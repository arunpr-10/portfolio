using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.SceneManagement;

public class ResetLevel : MonoBehaviour
{
    private LevelResetAnimation script;
    
    void Start()
    {
        script = FindFirstObjectByType<LevelResetAnimation>();
    }

    private void OnTriggerEnter(Collider other)
    {
        // if (other.CompareTag("LevelReset") && script != null)
        if (script != null)
        {
            Debug.Log("reset collided");
            script.ResetLevel(); // direct call instead of SendMessage
        }
    }
}
