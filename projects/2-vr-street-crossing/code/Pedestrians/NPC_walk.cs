using System.Collections;
using UnityEngine;
using UnityEngine.AI;

[RequireComponent(typeof(NavMeshAgent), typeof(Animator), typeof(Collider))]
public class NPC_walk : MonoBehaviour
{
    [Header("Patrol Settings")]
    [Tooltip("How far (in world units) to pick random patrol points around the NPC")]
    public float patrolRange = 50f;
    [Tooltip("How close is 'close enough' to a patrol point before picking a new one")]
    public float stoppingDistance = 1f;

    [Header("Animation Settings")]
    [Tooltip("Name of the bool param that drives Idle↔Walking")]
    public string runningBool = "Running";

    private NavMeshAgent agent;
    private Animator     anim;
    private Vector3   nextDest;
    private bool      hasDest;

    void Start()
    {
        agent = GetComponent<NavMeshAgent>();
        anim  = GetComponent<Animator>();
        
        // begin patrol immediately
        PickNewDestination();
    }

    void Update()
    {
        // If we've reached (or never set) a patrol point, pick a new one
        if (!hasDest ||
            (agent.remainingDistance <= stoppingDistance && !agent.pathPending))
        {
            PickNewDestination();
        }

        // feed the Running bool so your Idle↔Walking transitions fire
        anim.SetBool(runningBool, agent.velocity.magnitude > 0.1f);
    }

    private void PickNewDestination()
    {
        // Pick a random point in a sphere
        Vector3 random = transform.position + Random.insideUnitSphere * patrolRange;

        // Sample the NavMesh to find a nearby valid point
        if (NavMesh.SamplePosition(random, out NavMeshHit hit, patrolRange, NavMesh.AllAreas))
        {
            nextDest = hit.position;
            agent.SetDestination(nextDest);
            hasDest = true;
        }
        else
        {
            // If sampling failed (rare), try again next frame
            hasDest = false;
        }
    }
}
