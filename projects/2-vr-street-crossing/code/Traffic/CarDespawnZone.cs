using UnityEngine;
using System.Collections;

public class CarDespawnZone : MonoBehaviour
{
    private void OnTriggerEnter(Collider other)
    {
        Debug.Log("Trigger entered by: " + other.name);  // LOG 1

        // Try to get the CarAIController from this object or its parents
        CarAIController carAI = other.GetComponent<CarAIController>();
        if (carAI == null)
        {
            carAI = other.GetComponentInParent<CarAIController>();
        }

        if (carAI != null && carAI.isCarControlledByAI)
        {
            Debug.Log("Valid AI car found: " + carAI.name);  // LOG 2

            StartCoroutine(DestroyCarSafely(carAI.gameObject));
        }
        else
        {
            Debug.Log("Not an AI-controlled car or CarAIController not found.");  // LOG 3
        }
    }

    IEnumerator DestroyCarSafely(GameObject car)
    {
        car.SetActive(false);  // Disable immediately to avoid logic conflicts
        yield return null;     // Wait 1 frame
        Destroy(car);          // Then destroy
        Debug.Log("Car destroyed successfully.");  // LOG 4
    }
}
