using UnityEngine;

public class PlayerSpawner : MonoBehaviour
{
    void Start()
    {
        if (GameData.spawnAtSavedPosition)
        {
            transform.position = GameData.savedPlayerPosition;
            GameData.spawnAtSavedPosition = false; // Reset so next time it starts normally
        }
    }
}
