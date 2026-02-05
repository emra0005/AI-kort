document.addEventListener("DOMContentLoaded", function () {
    runProgram();
});

const steder = [

  {
    "sted":"kbh",
    "tekst":"København, dejlig by, nu bor jeg her:)"
  
  },
  {
    "sted":"hels",
    "tekst":"Helsingør, min dejlige hjem by"
  }
  
  ]

  async function runProgram() {
    let selected;
    let selectedId;
    let color;
    let fillcolor;
    let active;
    let popover = document.querySelector("#kunstnerinfo");

       // 1. Load svg map
    //------------------------------------------------------------------------------------	
    let rawSvg = await fetch("kort.svg");
    let svg = await rawSvg.text();
    document.querySelector("#map").innerHTML = svg;

    // 2. Skift farve ved klik, og vis tekst
    //-----------------------------------------------------------------------
    document.querySelector("#map #poi").addEventListener("click", (evt)=> clicked(evt));

    //function clicked
    //--------------------------------------------------------------------
    function clicked(evt){
  
    // a. find det klikkede element
    //----------------------------------------------
     selected = evt.target;

    // b. find det klikkede elementets ID
    //---------------------------------------------
    selectedId = selected.id;

    // c. find  det klikkede elements fillfarve
    //---------------------------------------------
    fillcolor = selected.getAttribute("fill");
    console.log(fillcolor);


    // d. vis info
    //--------------------------------------------
steder.forEach(sted => {
    if (sted.sted === selectedId) {
        document.querySelector("#tekst").textContent = sted.tekst;
    }
});

    // 4. hvis der tidligere har været klikket skal det forige element skifte farve til original
    //------------------------------------------------------------------------------------
if(active){
    active.setAttribute("fill",fillcolor);
}

    //gør det klikkede til det aktive
    //-------------------------------------------------------------------------
active = selected;

    //skift farve på det valgte
    //-------------------------------------------------------------------------
if (fillcolor == "#ff7bac"){
    document.querySelector ("#" + selectedId).setAttribute("fill","#123456");}
  

    //reset farve og skjul tekst hvis valgt elementet allerede er aktivt
    //--------------------------------------------------------------------------
    else{
        document.querySelector("#" + selectedId).setAttribute("fill", "#ff7bac")
    }

 popover.togglePopover();
  }
  document.addEventListener("click", ()=> {
 if (!popover.matches(":popover-open")){ 
    selected.setAttribute("fill", "#ff7bac");

 }
 });

};
