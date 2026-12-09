#if UNITY_EDITOR
using System.Collections.Generic;
using System.IO;
using UnityEditor;
using UnityEditor.SceneManagement;
using UnityEngine;
using NinjaFruit.Core;
using NinjaFruit.Gameplay;

namespace NinjaFruit.Editor
{
    /// <summary>
    /// One-click Unity Editor setup that creates the 12 FruitDataSO assets and scaffolds MainMenu/Gameplay scenes.
    /// </summary>
    public static class NinjaFruitSceneSetup
    {
        private const string SoFolder = "Assets/_Project/ScriptableObjects";
        private const string ScenesFolder = "Assets/_Project/Scenes";

        private readonly struct FruitSeed
        {
            public readonly string Id;
            public readonly string Name;
            public readonly int Points;
            public readonly Color Juice;

            public FruitSeed(string id, string name, int points, string hex)
            {
                Id = id;
                Name = name;
                Points = points;
                ColorUtility.TryParseHtmlString(hex, out Juice);
            }
        }

        private static readonly FruitSeed[] Seeds =
        {
            new("grape", "Winogrona", 60, "#9B59B6"),
            new("pear", "Gruszka", 70, "#A3CB38"),
            new("banana", "Banan", 80, "#FFD32A"),
            new("peach", "Brzoskwinia", 85, "#FF7F50"),
            new("orange", "Pomarańcza", 90, "#FFA502"),
            new("kiwi", "Kiwi", 95, "#7BED9F"),
            new("apple", "Jabłko", 100, "#FF4757"),
            new("cherry", "Wiśnie", 110, "#E84118"),
            new("strawberry", "Truskawka", 120, "#FF6B81"),
            new("mango", "Mango", 130, "#FFA801"),
            new("pineapple", "Ananas", 140, "#FBC531"),
            new("watermelon", "Arbuz", 150, "#2ED573")
        };

        [MenuItem("Ninja Fruit/Setup MVP Project")]
        public static void SetupMvpProject()
        {
            EnsureFolder(SoFolder);
            EnsureFolder(ScenesFolder);

            CreateFruitAssets();
            string mainMenuPath = CreateScene($"{ScenesFolder}/01_MainMenu.unity", includeSpawner: false);
            string gameplayPath = CreateScene($"{ScenesFolder}/02_Gameplay.unity", includeSpawner: true);

            EditorBuildSettings.scenes = new[]
            {
                new EditorBuildSettingsScene(mainMenuPath, true),
                new EditorBuildSettingsScene(gameplayPath, true)
            };

            AssetDatabase.SaveAssets();
            AssetDatabase.Refresh();
            Debug.Log("Ninja Fruit MVP project setup complete: 12 FruitDataSO + 2 scenes created.");
        }

        private static void CreateFruitAssets()
        {
            foreach (var seed in Seeds)
            {
                string assetPath = $"{SoFolder}/Fruit_{seed.Id}.asset";
                var so = AssetDatabase.LoadAssetAtPath<FruitDataSO>(assetPath);
                if (so == null)
                {
                    so = ScriptableObject.CreateInstance<FruitDataSO>();
                    AssetDatabase.CreateAsset(so, assetPath);
                }
                so.fruitId = seed.Id;
                so.displayName = seed.Name;
                so.points = seed.Points;
                so.juiceColor = seed.Juice;
                EditorUtility.SetDirty(so);
            }
        }

        private static string CreateScene(string path, bool includeSpawner)
        {
            var scene = EditorSceneManager.NewScene(NewSceneSetup.DefaultGameObjects, NewSceneMode.Single);
            if (Camera.main != null)
            {
                Camera.main.orthographic = true;
                Camera.main.orthographicSize = 5.5f;
                Camera.main.backgroundColor = new Color(0.99f, 0.96f, 0.89f);
            }

            var managers = new GameObject("Managers");
            managers.AddComponent<GameManager>();
            managers.AddComponent<AudioManager>();
            managers.AddComponent<KitchenAndProfileManager>();

            if (includeSpawner)
            {
                var gameplay = new GameObject("Gameplay");
                gameplay.AddComponent<FruitSpawner>();
                gameplay.AddComponent<MultiTouchSliceController>();
            }

            EditorSceneManager.SaveScene(scene, path);
            return path;
        }

        private static void EnsureFolder(string projectRelativePath)
        {
            if (Directory.Exists(projectRelativePath)) return;
            Directory.CreateDirectory(projectRelativePath);
        }
    }
}
#endif
