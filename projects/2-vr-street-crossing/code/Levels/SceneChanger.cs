using UnityEngine;
using UnityEngine.SceneManagement;

[RequireComponent(typeof(Collider))]
public class SceneChanger : MonoBehaviour
{
    [Tooltip("Name of the scene to load when the player reaches this trigger")]
    public string nextSceneName;

    private void Reset()
    {
        // ensure the trigger object is tagged correctly
        gameObject.tag = "LastPointOfLevel1";
        // make sure the collider is a trigger
        var col = GetComponent<Collider>();
        col.isTrigger = true;
    }

    private void OnTriggerEnter(Collider other)
    {
        // only react to the Player
        if (!other.CompareTag("Player")) return;

        if (string.IsNullOrEmpty(nextSceneName))
        {
            Debug.LogError($"[{name}] No scene name set in SceneChanger!");
            return;
        }

        // load the given scene
        SceneManager.LoadScene(nextSceneName);
    }
}
