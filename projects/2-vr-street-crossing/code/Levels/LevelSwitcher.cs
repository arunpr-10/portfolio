using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.SceneManagement;

public class LevelSwitcher : MonoBehaviour
{
    private LevelTransitionAnimation script;

    void Start()
    {
        script = FindFirstObjectByType<LevelTransitionAnimation>();
    }

    private void OnTriggerEnter(Collider other)
    {
        if (other.CompareTag("LevelExit") && script != null)
        {
            // Debug.Log("Next collided");
            script.LoadNextLevel(); // direct call
        }
    }
}
