class BTDoNothing{
    update(gameObject){
        return BehaviorTree.RUNNING
    }
    reset(){}
}

class BTPunch{
    static enemyFist
    update(gameObject){
        let enemyFist = instantiate(new EnemyFistGameObject(), gameObject.transform.position.clone())
        enemyFist.transform.scale = new Vector2(1, 2)
        enemyFist.transform.rotation = (Math.PI/2)
        return BehaviorTree.SUCCEEDED
    }
    reset(){}
}

class BTMove{
    constructor(speed, duration){
        this.speed = speed
        this.duration = duration
        this.reset()
    }
    update(gameObject){
        let distance = 0
        if(EnemyGameObject.firstMove == true && Time.time > this.startTime + this.duration/2){
            EnemyGameObject.firstMove = false
            return BehaviorTree.SUCCEEDED
        }
        else if (EnemyGameObject.firstMove == false && Time.time > this.startTime + this.duration){
            EnemyGameObject.firstMove = false
            return BehaviorTree.SUCCEEDED
        }
        distance = this.speed * Time.deltaTime
        gameObject.transform.position.y += distance
        return BehaviorTree.RUNNING
    }
    reset(){
        this.startTime = Time.time
    }
}

class EnemyGameObject extends GameObject{
    static firstMove = true
    health = 2 * Globals.levelCount
    enemyType = Globals.enemyList[Globals.enemyIndex]
    constructor(){
        super("Enemy", ["Enemy"], "fighters")
        let punchWait = 0
        let speed = 0
        let duration = 0
        if(this.enemyType == "Triangle"){
            this.addComponent(new Polygon(), {fillStyle: "brown", points: Assets.triangle})
            punchWait = 3
            speed = 150
            duration = 2
        }
        else if(this.enemyType == "Rectangle"){
            this.addComponent(new Polygon(), {fillStyle: "white", points: Assets.rectangle})
            punchWait = 5
            speed = 200
            duration = 3
        }
        this.addComponent(new EnemyController())
        this.addComponent(new Health(), {health:this.health})
        
        this.transform.scale = new Vector2(4, 4)
        Globals.bossHealth = this.health
        this.addComponent(new Collider())
        // this.addComponent(new RigidBody())

        const behaviorTree = new BehaviorTree()

        
        const moveSequence = new BTSequence([new BTMove(speed, duration), new BTMove(-1*speed, duration)])
        const punchSequence = new BTSequence([new BTWait(punchWait), new BTPunch()])
        behaviorTree.root = new BTParallel([moveSequence, punchSequence])
        this.addComponent(behaviorTree)
    }
}

        