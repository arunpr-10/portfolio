using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class PlayerCollectCoins : MonoBehaviour
{
    public int points = 0;
    // Start is called once before the first execution of Update after the MonoBehaviour is created
    void Start()
    {
        
    }

    // Update is called once per frame
    void Update()
    {
        
    }


    private void OnGUI()
    {
        GUI.Label(new Rect(20, 20, 200, 40), "Score: " + points);
    }
}
