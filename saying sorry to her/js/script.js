



// -----------------------------
// BACKGROUND MUSIC
// -----------------------------
const bgMusic = document.getElementById('bgMusic');
let musicStarted = false;
function startMusic() {
  if (!musicStarted) {
    bgMusic.volume = 0.3;
    bgMusic.play().catch(() => console.log("Autoplay blocked"));
    musicStarted = true;
    window.removeEventListener('click', startMusic);
  }
}
window.addEventListener('click', startMusic);

// -----------------------------
// FLOATING HEARTS
// -----------------------------
function createHeart() {
  const heart = document.createElement('div');
  heart.classList.add('heart');
  heart.style.left = Math.random() * window.innerWidth + 'px';
  heart.style.top = Math.random() * window.innerHeight + 'px';
  heart.style.animationDuration = 3 + Math.random() * 2 + 's';
  document.getElementById('hearts-container').appendChild(heart);
  setTimeout(() => heart.remove(), 5000);
}
setInterval(createHeart, 400);

// -----------------------------
// CARDS MODAL (TEXT)
// -----------------------------
const modal = document.getElementById('modal');
const modalText = document.getElementById('modal-text');
const closeBtn = document.getElementById('close');
const cards = document.querySelectorAll('.card');

let typingTimeouts = []; // store typewriter timeouts to cancel if modal closed

cards.forEach(card => {
  card.addEventListener('click', () => {
    const id = card.getAttribute("data-id");
    const message = messages[id];

    // Clear previous typewriter if modal is already open
    typingTimeouts.forEach(t => clearTimeout(t));
    typingTimeouts = [];
    modalText.innerHTML = "";

    modal.style.display = 'flex';
    typeWriter(modalText, message);
  });
});

// Close modal when clicking "×"
closeBtn.onclick = () => closeTextModal();

// Close modal when clicking outside
function closeTextModal() {
  modal.style.display = 'none';
  modalText.innerHTML = "";
  typingTimeouts.forEach(t => clearTimeout(t));
  typingTimeouts = [];
}

// -----------------------------
// IMAGE MODAL
// -----------------------------
const imageModal = document.getElementById('imageModal');
const openImageModal = document.getElementById('openImageModal');
const closeImageModal = document.getElementById('closeImageModal');

openImageModal.onclick = () => imageModal.style.display = 'block';
closeImageModal.onclick = () => imageModal.style.display = 'none';

// -----------------------------
// VIDEO MODAL
// -----------------------------
const videoModal = document.getElementById('videoModal');
const openVideoModal = document.getElementById('openVideoModal');
const closeVideoModal = document.getElementById('closeVideoModal');

openVideoModal.onclick = () => videoModal.style.display = 'block';
closeVideoModal.onclick = () => {
  videoModal.style.display = 'none';
  videoModal.querySelector('video').pause();
}

// -----------------------------
// CLOSE MODALS WHEN CLICKING OUTSIDE
// -----------------------------
window.onclick = (event) => {
  if (event.target === modal) closeTextModal();
  if (event.target === imageModal) imageModal.style.display = 'none';
  if (event.target === videoModal) {
    videoModal.style.display = 'none';
    videoModal.querySelector('video').pause();
  }
}

// -----------------------------
// TYPEWRITER
// -----------------------------
function typeWriter(element, text) {
  element.innerHTML = "";
  element.parentElement.scrollTop = 0;

  const paragraphs = text.split(/\n\s*\n/);
  let index = 0;

  function showParagraph() {
    if (index >= paragraphs.length) {
      showSignature();
      return;
    }

    const p = document.createElement("div");
    p.classList.add("letter-paragraph");
    element.appendChild(p);

    let i = 0;
    const content = paragraphs[index];

    function typeChar() {
      if (i < content.length) {
        p.innerHTML += content.charAt(i);
        i++;
        element.parentElement.scrollTop = element.parentElement.scrollHeight;

        const t = setTimeout(typeChar, 2);
        typingTimeouts.push(t);
      } else {
        p.classList.add("show");
        index++;
        const t = setTimeout(showParagraph, 400);
        typingTimeouts.push(t);
      }
    }

    typeChar();
  }

  function showSignature() {
    const sig = document.createElement("div");
    sig.classList.add("signature");
    sig.innerHTML = "NHEBEK chabbouhtii ";
    element.appendChild(sig);

    const t = setTimeout(() => {
      sig.classList.add("show");
      element.parentElement.scrollTop = element.parentElement.scrollHeight;
    }, 600);
    typingTimeouts.push(t);
  }

  showParagraph();
}

const messages = {
  1: `  nhebek nheb koul haja fik dho7ktek tabsimtek tbasbistek nheb e 9albek el abyedh eli ma7leh
        eli dhawali denya mta3i kif jit w dkhalet l74ayatiii 
        
        nheb tbi3tek w niytek e safiya kifeh tehtam liyaa
        el famille mta3i w tebda tas2al nheb kifeh tebda 7nina kifeh ena nomrodh kifeh tebda tlawej aliya nheb el 9ouwa mta3ek kifeh tgeri fi machaklek w 7yatek
        nheb e dfe eli 3andek personality mta3ek kifeh tkhali la3bed eli deyra bik y7eso bel 7ob w y7eso rwa7houm mawjoudin  
        kifeh tkhali el 7ayat telma3 juste khater intii w liyaaa kont dima inti w maynajemch ukoun 7ata 7ad akher ken inti inti chabbouhtiii 


        m3ak hata men b3id heki hiya el 7aja eli n7esha aham haja fi 7yatii manhebech nkoun m3ak akahaw 
        nheb nekber m3ak w nkoun sghir m3ak inti 7yati inti dari inti safe place mta3ii w khalinii narja3 ena safe place mta3ek    
        khater heki el 79i9a ema dho3et f thniya w tawa rja3et khalini narja3lek manfaskhouch eli sar mmayetbadalch ema nbadlo el mosta9bel
        nkhaliw eli konna mechin fih 
        
        n7ebek n7ebek barcha barcha`,

  2: ` a7na e zouz a7na HEDI + CHABBOUHA mafamech haja okhra ija nodkhlo fel healing phase ija nahkiw ija ne7lmo ija nebniw el future m3a b3a4na 
       ena 7a4er bech nkoun e rajel eli 7achtek bih fi 7yatek ena e rajel eli 7achtek bih fi 7yatek ema dho3et w rja3et l thniyaa 
       inti raja3tnii 7ata makher ema raja3tni 
       
       ena nmatchi m3ak nmatchi 9albek nmatchi el 7ob mta3ek m3a koul haja fiya 
       ija ne7tarmek ija nkhalik koul nhar t7es eli inti el rou7 f denya hedhii na3ref inti tawa tchouf ashel haja hiya teb3ed 
       ema mech el 7al heka mansaybouch b3a4na inti 7arebet wa7dek tawa n7arbo m3a b3a4na ena henim3ak lelekher 
       bkoul chay m3ak b9albi lkoul b mokhi lkoul same7 w a3tini akher forsa
       
       khali HEDI = CHABBOUHA tekmel
       erta7 misalech ebred ema arja3lii arj3elna mech el 7al neb3do mahouch el 7al kima denya fiha des challange w n3ichohoumhata el 7ob fi challange matakhlihech haja hedhi tba3edna
       ken ta3ref eli fama 7ata chwaya mate9fech aychek w matsayebnech aychek`,

  3: `nheb nkoun sari7 m3ak men 9albi na3ref eli wja3tek w jra7tek bkelmi w bel hajet eli normalement 
        na3melhoum makountech mawjoud wa9teli lazemni nkoun mawjoud w ma3melt chay wa9teli lazemni na3melhou


        fchelt bech bech n9adem f thniya eli t7a9e9lana el a7lem mta3na w khalit ahdefna tohrob men yedi 
        khaterni ma7atitech el effort eli inti test7a9o. kasert e thi9a mta3ek fiya w fchelt fel moment wa9teli inti 7yatek deja 
        rzina mech nrml alik b chay eli t3ich fih ,
        
        fi west hedha lkoul nheb n9oulek samahnii samahni 3al lekher razant alik koul chay
        inti 3omrek managnegt w 3omrek matlabet eli ena nkoun parfait ema ena thniya meme pas mchit fiha samahnii w 9ad man9oulek samahnii chwaya 
        w 3omri matsala7 w 3omri matkhales eli sar eli wja3tek bih w eli ena dhaya3to`
};


// -----------------------------
// IMAGE SLIDESHOW
// -----------------------------
let slideIndex = 0;
const slides = document.getElementsByClassName("slides");

const showSlides = (n) => {
  if (n >= slides.length) slideIndex = 0;
  if (n < 0) slideIndex = slides.length - 1;
  for (let i = 0; i < slides.length; i++) slides[i].style.display = "none";
  slides[slideIndex].style.display = "block";
}

showSlides(slideIndex);

document.querySelector(".prev").onclick = () => { slideIndex--; showSlides(slideIndex); }
document.querySelector(".next").onclick = () => { slideIndex++; showSlides(slideIndex); }

// -----------------------------
// DARK MODE TOGGLE
// -----------------------------
const toggleBtn = document.getElementById("darkToggleBtn");
const title = document.getElementById("mainTitle");

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    title.textContent = "This Life Without You";
    toggleBtn.textContent = "This Life With You";
  } else {
    title.textContent = "This Life With You";
    toggleBtn.textContent = "This Life Without You";
  }
});
