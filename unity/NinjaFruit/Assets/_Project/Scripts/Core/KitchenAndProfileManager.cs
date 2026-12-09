using System;
using System.Collections.Generic;
using UnityEngine;

namespace NinjaFruit.Core
{
    public class KitchenAndProfileManager : MonoBehaviour
    {
        public static KitchenAndProfileManager Instance { get; private set; }

        private const string ActiveAvatarKey = "ninjaFruitActiveAvatar";
        private const string BladeKey = "ninjaFruitActiveBlade";
        private const string RecipeIdxKey = "ninjaFruitRecipeIdx";

        public static readonly string[] Avatars = { "🦊", "🐼", "🦁", "🐸" };
        public string ActiveAvatar { get; private set; } = "🦊";
        public string ActiveBlade { get; private set; } = "cyan";
        public int RecipeIndex { get; private set; }

        private readonly Dictionary<string, int> _recipeProgress = new();

        public event Action OnUpdated;

        private void Awake()
        {
            if (Instance != null && Instance != this)
            {
                Destroy(gameObject);
                return;
            }
            Instance = this;
            ActiveAvatar = PlayerPrefs.GetString(ActiveAvatarKey, "🦊");
            ActiveBlade = PlayerPrefs.GetString(BladeKey, "cyan");
            RecipeIndex = PlayerPrefs.GetInt(RecipeIdxKey, 0);
        }

        public int GetHighScore()
        {
            return PlayerPrefs.GetInt($"ninjaFruitHighScore_{ActiveAvatar}", 0);
        }

        public void SelectAvatar(string avatar)
        {
            ActiveAvatar = avatar;
            PlayerPrefs.SetString(ActiveAvatarKey, avatar);
            PlayerPrefs.Save();
            OnUpdated?.Invoke();
        }

        public void SaveHighScoreIfBest(int score)
        {
            if (score <= GetHighScore()) return;
            PlayerPrefs.SetInt($"ninjaFruitHighScore_{ActiveAvatar}", score);
            PlayerPrefs.Save();
            OnUpdated?.Invoke();
        }

        public void RecordFruitForRecipe(string fruitId)
        {
            _recipeProgress.TryGetValue(fruitId, out int current);
            _recipeProgress[fruitId] = current + 1;
            OnUpdated?.Invoke();
        }
    }
}
