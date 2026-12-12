class MainGameObject extends GameObject{
    health = Globals.healthStat + 2
    constructor(){
        super("Main", ["Player"], "fighters")
        this.addComponent(new UpdateComponent())
        this.addComponent(new Polygon(), {fillStyle:"tan", points: Assets.square})
        this.addComponent(new Collider())
        this.addComponent(new RigidBody())

        this.addComponent(new Health(), {health:this.health})
        Globals.playerHealth = this.health
    }
}