document.addEventListener('DOMContentLoaded', () => {
  const svgElement = document.querySelector('.wave-svg');
  const originalTextPath = document.getElementById('originalTextPath');
  const pathElement = document.getElementById('wavePath');

  if (!svgElement || !originalTextPath || !pathElement) return;

  const phrase = "It's Me I Bet • ";
  const phraseLength = 400; 
  const width = svgElement.viewBox.baseVal.width;
  const height = svgElement.viewBox.baseVal.height;


  const numberOfClones = Math.ceil(width / phraseLength) + 10;
  const clonedTexts = [];

  
  for (let i = -5; i < numberOfClones; i++) {
    const newText = document.createElementNS("http://www.w3.org/2000/svg", "text");
    newText.setAttribute("class", "text-on-path");
    newText.style.fill = "#990000";
    newText.style.fontWeight = "bold";
    newText.style.fontSize = "60px";

    const newTextPath = document.createElementNS("http://www.w3.org/2000/svg", "textPath");
    newTextPath.setAttribute("href", "#wavePath");
    newTextPath.textContent = phrase;

    newText.appendChild(newTextPath);
    svgElement.appendChild(newText);

    clonedTexts.push({
      textPathElement: newTextPath,
      offset: i * phraseLength
    });
  }

  originalTextPath.remove();

  const speed = 0.5;
  const waveAmplitude = 35; 
  const waveFrequency = 0.004; 

  function generateWavePath() {
    const pathData = [];
    
    
    for (let x = -200; x <= width + 200; x += 10) {
      
    
      const y = (height / 2) + Math.sin(x * waveFrequency) * waveAmplitude;
      
      if (x === -200) {
        pathData.push(`M${x},${y}`);
      } else {
        pathData.push(`L${x},${y}`);
      }
    }
    return pathData.join(" ");
  }

  function animateTextWave() {
    clonedTexts.forEach(item => {
      item.offset -= speed;
      if (item.offset < -phraseLength) {
        item.offset += (clonedTexts.length) * phraseLength;
      }
      item.textPathElement.setAttribute("startOffset", `${item.offset}px`);
    });
    requestAnimationFrame(animateTextWave);
  }

  pathElement.setAttribute("d", generateWavePath());
  animateTextWave();
});