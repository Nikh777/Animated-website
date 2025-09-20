// Select the custom cursor element by its ID "cursor"
var crsr = document.querySelector("#cursor")
// Select the blurred cursor element by its ID "cursor-blur"
var blr = document.querySelector("#cursor-blur")

// Listen for mouse movement on the entire document
document.addEventListener("mousemove", function(dets){ 
    // 'dets' = Mouse event object containing mouse position (x, y)
    
    // Move custom cursor 30px to the right of mouse x-coordinate
    crsr.style.left = dets.x + 30 + "px" 
    // Move custom cursor to mouse y-coordinate
    crsr.style.top = dets.y + "px"
    
    // Move blurred cursor 250px to the left of mouse x-coordinate
    blr.style.left = dets.x - 250 + "px" 
    // Move blurred cursor 250px above mouse y-coordinate
    blr.style.top = dets.y - 250 + "px"
})

// Select all <h4> elements inside the navbar (#nav)
var h4all = document.querySelectorAll("#nav h4") 

// Loop through each <h4> element
h4all.forEach(function(elem){ 
    console.log(elem) // Print element to console (debugging)
    
    // When mouse enters the <h4> element
    elem.addEventListener("mouseenter", function(){ 
        crsr.style.scale = 3 // Enlarge cursor 3x
        crsr.style.border = "1px solid #fff" // Add white border
        crsr.style.backgroundColor = "transparent" // Make cursor background transparent
    })
    
    // When mouse leaves the <h4> element
    elem.addEventListener("mouseleave", function(){ 
        crsr.style.scale = 1 // Reset cursor scale to normal
        crsr.style.border = "0px solid #95C11E" // Remove border
        crsr.style.backgroundColor = "#95C11E" // Restore green background
    })
})

// GSAP animation to change navbar (#nav) background and height on scroll
gsap.to("#nav",{
    backgroundColor:"#000", // Change navbar background to black
    height:"110px", // Change navbar height to 110px
    duration:0.5, // Animation duration 0.5s
    scrollTrigger:{ // Trigger animation on scroll
        trigger:"#nav", // Element to watch
        scroller:"body", // Scroll container
        // markers:true, // Optional debugging markers (commented)
        start:"top -10%", // When scroll reaches this point
        end:"top -11%", // End of animation
        scrub:1 // Smooth animation tied to scroll
    }
})

// GSAP animation for main content background change on scroll
gsap.to("#main",{
    backgroundColor:"#000", // Background changes to black
    scrollTrigger:{ 
        trigger:"#main", 
        scroller:"body",
        // markers:true,
        start:"top -25%", // Start animation when top of #main is -25% viewport
        end:"top -80%", // End animation when top of #main is -80% viewport
        scrub:2 // Smooth transition along scroll
    }
})

// GSAP animation for About Us section images and text
gsap.from("#about-us img,#about-us-in",{ 
    y:90, // Move up 90px from initial position
    opacity:0, // Start invisible
    duration:1, // Animation lasts 1 second
    stagger:0.4, // Delay between multiple elements
    scrollTrigger:{
        trigger:"#about-us", // Start when About Us section is reached
        scroller:"body",
        // markers:true,
        start:"top 60%", // Start animation when top of trigger is at 60% viewport
        end:"top 55%", // End animation at 55%
        scrub:3 // Smooth animation
    }
})

// GSAP animation for all cards
gsap.from(".card",{ 
    scale:0.8, // Start slightly smaller
    opacity:0, // Start invisible
    duration:1, // Animation 1 second
    stagger:0.4, // Delay between each card
    scrollTrigger:{
        trigger:".card", // Trigger on each card
        scroller:"body",
        // markers:true,
        start:"top 70%",
        end:"top 65%",
        scrub:1
    }
})

// Animation for decorative colon element 1
gsap.from("#colon1",{ 
    y:-70, // Move down from -70px
    x:-70, // Move right from -70px
    scrollTrigger:{
        trigger:"#colon1",
        scroller:"body",
        // markers:true,
        start:"top 60%",
        end:"top 55%",
        scrub:4
    }
})

// Animation for decorative colon element 2
gsap.from("#colon2",{ 
    y:70, // Move up from +70px
    x:70, // Move left from +70px
    scrollTrigger:{
        trigger:"#colon2",
        scroller:"body",
        // markers:true,
        start:"top 60%",
        end:"top 55%",
        scrub:4
    }
})

// Animation for Page 4 heading
gsap.from("#page4 h1", { 
  y: 50, // Start 50px below
  scrollTrigger: { 
    trigger: "#page4 h1", 
    scroller: "body", 
    // markers:true,
    start: "top 75%", 
    end: "top 70%", 
    scrub: 3, 
  },
});

// Animation for Food & Drink section
gsap.from("#food-drink", { 
  y: 100, // Start 100px below
  opacity: 0, // Start invisible
  duration: 1, // Last 1 second
  scrollTrigger: { 
    trigger: "#food-drink", 
    scroller: "body", 
    // markers: true,
    start: "top 80%", 
    end: "top 75%", 
    scrub: 2, 
  },
});
