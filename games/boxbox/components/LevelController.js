class LevelController extends Component{
    static podiumOverlaps = false
    start(){
        SceneManager.loadScene(GenericLevel, true)
    }
    update(){
        let player = GameObject.find("Main")
        let enemy = GameObject.find("Enemy")
        let podiums = GameObject.findGameObjectsWithTag("Podium")
        
        if(Globals.level < Globals.levelList.length){
            if(!enemy && Globals.level%2 == 0){
                Globals.level += 1
                Globals.enemyIndex += 1
                SceneManager.loadScene(Globals.levelList[Globals.level])
            }
            else if(LevelController.podiumOverlaps == true && Globals.level%2 == 1){
                Globals.level += 1
                LevelController.podiumOverlaps = false
                SceneManager.loadScene(Globals.levelList[Globals.level])
            }
        }
        else if(LevelController.podiumOverlaps == true || !enemy){
            SceneManager.loadScene(WinScene)
        }
    }
}