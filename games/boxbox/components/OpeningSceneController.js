class OpeningSceneController extends Component{
    start(){
        
    }
    update(){
        if(Input.keysDown.length != 0){
            Globals.gameEnded = false
            SceneManager.loadScene(Globals.levelList[Globals.level])
        }
    }
}
