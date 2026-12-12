class EnemyFistController extends Component{
    punchTime = 0
    punchOccurred = false
    hitOccurred = false
    
    start(){
        // this.timeSinceLastPunch = 0
    }
    fixedUpdate(){
        // this.timeSinceLastPunch += 1
    }
    update(){
        
        this.punchTime += Time.deltaTime
        if(this.punchTime < Time.deltaTime*60*40){
                this.transform.position.x -= 300 * Time.deltaTime
                this.punchOccurred = true
        }
        else if(this.punchOccurred && this.punchTime > Time.deltaTime*60*20){
            if (this.hitOccurred == false){
                this.gameObject.destroy()
            }
        }
        else{
            this.punchTime = 0
            this.punchOccurred = false
            this.hitOccurred = false
            // this.timeSinceLastPunch = 0
        }
    }


    onTriggerStay(other, minimumTransformVector){
        if (other.name == "Main"){
            if (this.hitOccurred == false){
                this.gameObject.destroy()
                this.hitOccurred = true
                let playerGameObjects = GameObject.findGameObjectsWithTag("Player")
                for (const playerGameObject of playerGameObjects){
                    let healthComponent = playerGameObject.getComponent(Health)
                    healthComponent.health -= 1
                    let gameObjects = GameObject.findGameObjectsByType(Transform)
                    for(const gameObject of gameObjects){
                        gameObject.broadcastMessage("updatePlayerHealth", [1])
                    }
                }
            }
        }
    }
}