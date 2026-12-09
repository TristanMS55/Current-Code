class DeathSceneController extends Component{
    start(){
        this.startingTime = Time.time

        Globals.points = 0
        Globals.levelCount = 0
        Globals.bossHealth = 0
        Globals.playerHealth = 0
        Globals.level = 0
        Globals.punchSpeed = 20
        Globals.healthStat = 0
        
        Power.standardDamage = 1
        Power.lightningDamage = 0
        Power.burnDamage = 0
        Power.burnTime = 0
        Power.speed = 1
        Power.triPunch = false
    }
    update(){
        if(Time.time >= this.startingTime+5){
            SceneManager.loadScene(OpeningScene)
        }
    }
}
