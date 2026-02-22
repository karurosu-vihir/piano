//Notas
const notes = ['A0','Bb0','B0','C1','Db1','D1','Eb1','E1','F1','Gb1','G1','Ab1',
  'A1','Bb1','B1','C2','Db2','D2','Eb2','E2','F2',
  'Gb2','G2','Ab2','A2','Bb2','B2','C3','Db3','D3','Eb3','E3','F3','Gb3','G3',
  'Ab3','A3','Bb3','B3','C4','Db4','D4','Eb4','E4','F4','Gb4','G4','Ab4','A4','Bb4',
  'B4','C5','Db5','D5','Eb5','E5','F5','Gb5','G5','Ab5','A5','Bb5','B5','C6','Db6','D6',
  'Eb6','E6','F6','Gb6','G6','Ab6','A6','Bb6','B6','C7','Db7','D7','Eb7','E7','F7','Gb7',
  'G7','Ab7','A7','Bb7','B7','C8',
];

const altNames = {
  'A#0': 'Bb0','C#1': 'Db1','D#1': 'Eb1','F#1': 'Gb1','G#1': 'Ab1','A#1': 'Bb1','C#2': 'Db2','D#2': 'Eb2',
  'F#2': 'Gb2','G#2': 'Ab2','A#2': 'Bb2','C#3': 'Db3','D#3': 'Eb3','F#3': 'Gb3','G#3': 'Ab3','A#3': 'Bb3',
  'C#4': 'Db4','D#4': 'Eb4','F#4': 'Gb4','G#4': 'Ab4','A#4': 'Bb4','C#5': 'Db5','D#5': 'Eb5','F#5': 'Gb5',
  'G#5': 'Ab5','A#5': 'Bb5','C#6': 'Db6','D#6': 'Eb6','F#6': 'Gb6','G#6': 'Ab6','A#6': 'Bb6',
  'C#7': 'Db7','D#7': 'Eb7','F#7': 'Gb7','G#7': 'Ab7','A#7': 'Bb7',
};

const key_names = ['C','D','E','F','G','A','B','C','D','E','F','G','A','B','C']

const color_keys = {'C':'rgb(255, 182, 193)','D':'rgb(255, 255, 204)','E':'rgb(173, 216, 230)','F':'rgb(198, 239, 206)','G':'rgb(221, 160, 221)','A':'rgb(255, 224, 178)','B':'rgb(255, 209, 220)'}

//document
let physical_keys = document.querySelector(".piano-container")
let all_keys = []
let clean_notes = []
choice = false
let old_number = 0
let tone = 1
let selected_children = [] 
let selected_child = ""

function load(){
  for (let index = 1; index < 15; index++) {
      choice = !choice
      clean_notes.push(serie(index,choice))
  }
  for (let index = 1; index < 16; index++) {
      if(index == 8)
        tone +=1
      else if (index == 15)
        tone += 1
      if(clean_notes.includes(index) || index == 15){
        physical_keys.innerHTML += `<div class="keys lonely_keys"><span>${key_names[index-1]}${tone}</span></div>`
      }
      else{
          physical_keys.innerHTML += `<div class="keys">
                <div class="subkey">
                  <span>${key_names[index-1]}#${tone}</span>
                </div>
                <span>${key_names[index-1]}${tone}</span>
            </div>`
      }
  }
  all_keys = document.querySelectorAll(".keys")
  all_keys.forEach((key)=>{
      key.addEventListener("click",(e)=>{
        selected_children =e.target.children
        if(e.target.localName == "span"){
            selected_children = e.target.parentElement.children
            console.log(selected_children)
        }
        selected_child = selected_children[selected_children.length - 1].innerText
        if(selected_child in altNames)
          selected_child = altNames[selected_child]
        else{
          key.style.setProperty("--active-color", color_keys[selected_child[0]]);
          key.classList.add("key_active");
        }
        let audio = new Audio(`./Keysounds/${selected_child}.mp3`)
        audio.play()
        setTimeout(() => {
          key.classList.remove("key_active");
        }, 2000);
      })
  })
  console.log(clean_notes)
}

document.addEventListener("DOMContentLoaded",()=>{
  load()
})



const serie = (i,choice)=>{
  if(choice){
    nxt_number = old_number + 3
  } else{
    nxt_number = old_number + 4
  }
  old_number = nxt_number
  return nxt_number
}


//slider code from SnippetsDevelop
let knob = document.querySelector(".knob");
let img = document.querySelector(".img_knob")
let percent = 0;
let percent_breakpoint = 0;
let isRotating = false;

document.addEventListener("mousedown", (e) => {
        if (e.target.closest(".img_knob")) {
          isRotating = true;
        }
      });

const rotateKnob = (e) => {
  if (isRotating) {
    let knobX = knob.getBoundingClientRect().left + knob.clientWidth / 2;
    let knobY = knob.getBoundingClientRect().top + knob.clientHeight / 2;

    let deltaX = e.clientX - knobX;
    let deltaY = e.clientY - knobY;

    let angleRad = Math.atan2(deltaY, deltaX);
    let angleDeg = (angleRad * 180) / Math.PI;

    let rotationAngle = (angleDeg - 135 + 360) % 360;

    if (rotationAngle <= 270) {
      let progressPercent = rotationAngle / 270;
      percent = Math.round(progressPercent * 100);
      if(percent % 25 == 0){
          img.src = `./images/knob${percent/25 + 1}.png`
          change_keys(percent/25 + 1)
      }
    }
  }
};

document.addEventListener("mousemove", rotateKnob);

document.addEventListener("mouseup", () => {
isRotating = false;
      });

function change_keys(tone){
  console.log("centro")
  all_keys.forEach((key,index)=>{
          if(index == 7)
        tone +=1
      else if (index == 14)
        tone += 1
    let child_keys = key.children
    let child_key = ""
    if(child_keys.length > 1){
      child_key = child_keys[0].children[0].innerText
      child_keys[0].children[0].innerText = child_key.slice(0,-1) + tone
      child_key = child_keys[1].innerText
      child_keys[1].innerText = child_key.slice(0,-1) + tone
    }
    else{
      child_key = child_keys[0].innerText
      child_keys[0].innerText = child_key.slice(0,-1) + tone
    }
  })
}
