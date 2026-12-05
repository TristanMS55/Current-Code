class EnemyLaserController extends Component{
    update(){
        this.transform.position.y += Time.deltaTime*180

        if(this.transform.position.y < 50){
            this.gameObject.destroy()
        }
    }
}