using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class CollectCoins : MonoBehaviour
{
    
    void Start()
    {
        
    }

    // Update is called once per frame
    void Update()
    {
        
    }

    private void  OnTriggerEnter(Collider other)
    {
        if(other.name=="PlayerArmature")
        {
            other.GetComponent<PlayerCollectCoins>().points++;
            Destroy(gameObject);
        }
    }
}
