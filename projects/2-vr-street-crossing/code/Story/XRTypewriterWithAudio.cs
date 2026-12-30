using UnityEngine;
using TMPro;
using UnityEngine.SceneManagement;

public class XRTypewriterWithAudio : MonoBehaviour
{
    [Header("Timer Settings")]
    [Tooltip("Delay (in seconds) before the text starts displaying.")]
    public float startDelay = 2f; // Default: 2 seconds

    [Header("UI References")]
    [Tooltip("Assign your TextMeshProUGUI object here.")]
    public TextMeshProUGUI textMeshPro;

    [Header("Audio Settings")]
    [Tooltip("Assign your AudioSource here.")]
    public AudioSource audioSource;

    [Header("Text Settings")]
    [TextArea(3, 10)]
    [Tooltip("Type the full text to be displayed.")]
    public string fullText;

    [Header("Scene Settings")]
    [Tooltip("The name of the scene to load after the text finishes.")]
    public string nextSceneName;

    private bool isTextDisplaying = false;

    void Start()
    {
        // Force AudioSource to 2D and full volume
        audioSource.spatialBlend = 0f;
        audioSource.volume = 1f;

        if (textMeshPro != null && audioSource != null && audioSource.clip != null && !string.IsNullOrEmpty(fullText))
        {
            StartCoroutine(PlayTextAndAudio());
        }
        else
        {
            Debug.LogWarning("Missing references or text. Please assign everything in the Inspector.");
        }
    }

    private System.Collections.IEnumerator PlayTextAndAudio()
    {
        isTextDisplaying = true;

        // Wait for the delay timer before starting
        if (startDelay > 0f)
        {
            yield return new WaitForSeconds(startDelay);
        }

        // Start playing the audio
        audioSource.Play();

        // Calculate the interval per character based on the audio length
        float clipLength = audioSource.clip.length;
        int totalChars = fullText.Length;
        float timePerChar = clipLength / totalChars;

        textMeshPro.text = "";

        for (int i = 0; i < totalChars; i++)
        {
            textMeshPro.text += fullText[i];
            yield return new WaitForSeconds(timePerChar);
        }

        // OPTIONAL: Stop the audio if you want it to stop before the scene switches
        // audioSource.Stop();

        isTextDisplaying = false;

        // Load the next scene by name
        if (!string.IsNullOrEmpty(nextSceneName))
        {
            SceneManager.LoadScene(nextSceneName);
        }
        else
        {
            Debug.LogWarning("Next scene name is not set.");
        }
    }
}
