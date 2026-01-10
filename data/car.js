// class Car{
//     brand;
//     model;
//     speed=0;
//     isTrunkOpen=false;

//     constructor(carDetails){
//         this.brand=carDetails.brand;
//         this.model=carDetails.model;
//     }

//     displayInfo(){
//         const trunkStatus=this.isTrunkOpen? 'open':'closed';
//         console.log(`${this.brand} ${this.model}
//             , Speed: ${this.speed} kmph, Trunk: ${trunkStatus}`);
//     }

//     go(){
//         if(!this.isTrunkOpen){
//             this.speed+=5;
//         }
//         if(this.speed>200){
//             this.speed=200
//         }
//     }

//     openTrunk(){
//         if(this.speed===0){
//             this.isTrunkOpen=true;
//         }
//     }

//     closeTrunk(){
//         this.isTrunkOpen=false;
//     }

//     brake(){
//         this.speed-=5

//         if(this.speed<0){
//             this.speed=0
//         }
//     }

// }



// const car1=new Car(
//     {
//         brand:'toyota',
//         model:'innova'
//     }
// );

// const car2=new Car({
//     brand:'Hyundai',
//     model:'i20 Sportz'
// });

// console.log(car1);
// console.log(car2);
// car1.displayInfo();
// car2.displayInfo();

// car1.go();
// car1.go();
// car1.go();
// car1.displayInfo();

// car1.openTrunk();
// car1.displayInfo();

// car2.displayInfo();
// car2.go();
// car2.go();
// car2.brake();
// car2.displayInfo();

// car2.openTrunk();
// car2.go();
// car2.displayInfo();


class Car {
  #brand;
  #model;
  // You can set a default value for a property
  // here, or in the constructor. They do the
  // same thing. This is just a shortcut.
  speed = 0;
  isTrunkOpen = false;

  constructor(carDetails) {
    this.#brand = carDetails.brand;
    this.#model = carDetails.model;
    // You can set a default value for a property
    // here or directly in the property above.
    // this.speed = 0;
  }

  displayInfo() {
    const trunkStatus = this.isTrunkOpen ? 'open' : 'closed';

    console.log(
      `${this.#brand} ${this.#model}, Speed: ${this.speed} km/h, Trunk: ${trunkStatus}`
    );
  }

  go() {
    if (!this.isTrunkOpen) {
      this.speed += 5;
    }

    // Limit the speed to 200.
    if (this.speed > 200) {
      this.speed = 200;
    }
  }
  brake() {
    this.speed -= 5;
    // Limit the speed to 0.
    if (this.speed < 0) {
      this.speed = 0;
    }
  }

  openTrunk() {
    if (this.speed === 0) {
      this.isTrunkOpen = true;
    }
  }

  closeTrunk() {
    this.isTrunkOpen = false;
  }
}

// const car1 = new Car({
//   brand: 'Toyota',
//   model: 'Corolla'
// });
// const car2 = new Car({
//   brand: 'Tesla',
//   model: 'Model 3'
// });
// console.log(car1);
// console.log(car2);

// car1.displayInfo();
// car1.go();
// car1.go();
// car1.go();
// car1.brake();
// car1.displayInfo();

// // Trunk should not open since the car is moving.
// car1.openTrunk();
// // console.log(Car.isTrunkOpen);
// car1.go();
// car1.displayInfo();

// car2.displayInfo();
// car2.go();
// car2.brake();
// car2.brake();
// car2.displayInfo();

// // Trunk should open since the car is not moving.
// car2.openTrunk();
// // Car should not go since the trunk is open.
// car2.go();
// car2.displayInfo();


class RaceCar extends Car{
    acceleration;

    constructor(carDetails){
        super(carDetails);
        this.acceleration=carDetails.acceleration;
    }

    go(){
        this.speed+=this.acceleration;

        if(this.speed>300){
            this.speed=300;
        }
    }

    openTrunk(){
        console.log('Race cars do not have a trunk');
    }

    closeTrunk(){
        console.log('Race cars do not have a trunk');
    }
}

    const car1=new Car({
        brand:'Toyata',
        model:'Corolla'
    });

    const car2=new  Car({
        brand:'Tesla',
        model:'three'
    });

    const raceCar=new RaceCar({
        brand:'mcLaren',
        model:'F1',
        acceleration:20
    });


    car1.displayInfo();
car1.go();
car1.go();
car1.go();
car1.brake();
car1.displayInfo();
// Trunk should not open since the car is moving.
car1.openTrunk();
car1.go();
car1.displayInfo();
car2.displayInfo();
car2.go();
car2.brake();
car2.brake();
car2.displayInfo();
// Trunk should open since the car is not moving.
car2.openTrunk();
// Car should not go since the trunk is open.
car2.go();
car2.displayInfo();

raceCar.go();
raceCar.go();
raceCar.go();
raceCar.displayInfo();
raceCar.openTrunk();
raceCar.displayInfo();
raceCar.brake();
raceCar.closeTrunk();
raceCar.displayInfo();

