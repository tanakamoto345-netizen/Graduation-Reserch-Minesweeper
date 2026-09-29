(function(){
  const LEVELS = {
    beginner:     { rows: 9,  cols: 9,  mines: 10 },
    intermediate: { rows: 16, cols: 16, mines: 40 },
    expert:       { rows: 16, cols: 30, mines: 99 },
  };

  const boardEl = document.getElementById('board');
  const mineCountEl = document.getElementById('mine-count');
  const timerEl = document.getElementById('timer');
  const statusEl = document.getElementById('status');
  const faceBtn = document.getElementById('reset-btn');
  const diffButtons = document.querySelectorAll('.difficulty button');

  let level = 'beginner';
  let rows, cols, mineTotal;
  let grid = [];
  let firstClickDone = false;
  let gameOver = false;
  let flagsPlaced = 0;
  let revealedCount = 0;
  let timerHandle = null;
  let secondsElapsed = 0;

  function makeGrid(r, c){
    const g = [];
    for(let i=0;i<r;i++){
      const row = [];
      for(let j=0;j<c;j++){
        row.push({ mine:false, revealed:false, flagged:false, adjacent:0 });
      }
      g.push(row);
    }
    return g;
  }

  function forEachNeighbor(r, c, fn){
    for(let dr=-1; dr<=1; dr++){
      for(let dc=-1; dc<=1; dc++){
        if(dr===0 && dc===0) continue;
        const nr = r+dr, nc = c+dc;
        if(nr>=0 && nr<rows && nc>=0 && nc<cols) fn(nr, nc);
      }
    }
  }

})();