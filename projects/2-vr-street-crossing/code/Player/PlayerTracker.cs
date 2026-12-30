using UnityEngine;

public class PlayerTracker : MonoBehaviour
{
    void Update()
    {
        GameData.savedPlayerPosition = transform.position;
    }
}
