class EnemyFistGameObject extends GameObject{
    
    constructor(){
        super("EnemyFist", [], "fists")
        this.addComponent(new EnemyFistController())
        this.addComponent(new Polygon(), {fillStyle:"black", points:Assets.triangle})
        
        this.addComponent(new Collider(), {isTrigger: true})
        this.addComponent(new RigidBody())
    }
}