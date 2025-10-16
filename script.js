let weapons = document.querySelectorAll(".images");
let weaponsName = ["paper" , "rock" , "scissors"];
let userChoose = document.querySelector("#user-choose");
let CPUChoose = document.querySelector("#cpu-choose");
let chooseTitle = document.querySelector("#choose-title");
let selectedItem = null;
let srcs = ["images/paper.png" , "images/rock.png" , "images/scissors.png"];
let points = document.querySelectorAll(".point");
for (const weapon of weapons) {
    weapon.addEventListener("click" , ()=>select(weapon));
}
function select (weapon){
    let i = 0 ;
    for (const weaponElement of weapons) {
        if(weaponElement === weapon){
            chooseTitle.innerHTML = "you choose " + weaponsName[i];
            userChoose.src = srcs[i];
        }
        i++;
    }
    let cpu = Math.floor(Math.random()*3);
    if(cpu == 3){cpu = 2;}
    CPUWeapon = weapons[cpu];
    CPUChoose.src = srcs[cpu];
    document.querySelector("#cpu-title").innerHTML =  "CPU Choose " + weaponsName[cpu];

        if(CPUWeapon == weapons[0] && weapon == weapons[1] || CPUWeapon == weapons[1] && weapon == weapons[2]
        || CPUWeapon == weapons[2] && weapon == weapons[0]){
        points[0].innerHTML++;
    }else if(weapon === CPUWeapon){

    }
    else{
        points[1].innerHTML++;
    }
}



