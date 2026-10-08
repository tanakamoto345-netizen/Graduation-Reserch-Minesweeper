(function () {
  const LEVELS = {
    beginner: { rows: 9, cols: 9, mines: 10 },
    intermediate: { rows: 16, cols: 16, mines: 40 },
    expert: { rows: 16, cols: 30, mines: 99 },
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

  function makeGrid(r, c) {
    const g = [];
    for (let i = 0; i < r; i++) {
      const row = [];
      for (let j = 0; j < c; j++) {
        row.push({ mine: false, revealed: false, flagged: false, adjacent: 0 });
      }
      g.push(row);
    }
    return g;
  }

  function forEachNeighbor(r, c, fn) {
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (dr === 0 && dc === 0) continue;
        const nr = r + dr, nc = c + dc;
        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) fn(nr, nc);
      }
    }
  }

 function placeMines(excludeR, excludeC){
  let placed = 0;
  while(placed < mineTotal){
    const r = Math.floor(Math.random() * rows);
    const c = Math.floor(Math.random() * cols);
    const tooClose = Math.abs(r-excludeR)<=1 && Math.abs(c-excludeC)<=1;
    if(grid[r][c].mine || tooClose) continue; 
    grid[r][c].mine = true;
    placed++;
  }

  
  for(let r=0; r<rows; r++){
    for(let c=0; c<cols; c++){
      if(grid[r][c].mine) continue;
      let count = 0;
      forEachNeighbor(r, c, (nr, nc) => {
        if(grid[nr][nc].mine) count++;
      });
      grid[r][c].adjacent = count;
    }
  }
}

    function startTimer() {
      if (timerHandle) return;
      timerHandle = setInterval(() => {
        secondsElapsed++;
        timerEl.textContent = String(Math.min(secondsElapsed, 999)).padStart(3, '0');
      }, 1000);
    }

    function stopTimer() {
      clearInterval(timerHandle);
      timerHandle = null;
    }

    function updateMineCount() {
      const remaining = mineTotal - flagsPlaced;
      mineCountEl.textContent = String(remaining).padStart(3, '0');
    }

    function buildBoardOM() {
      boardEl.innerHTML = '';
      boardEl.style.gridTemplateRows = `repeat(${rows}, 1fr)`;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const cell = document.createElement('div');
          cell.className = 'cell hidden';
          cell.dataset.row = r;
          cell.dataset.col = c;
          cell.addEventListener('click', onCellClick);
          cell.addEventListener('contextmenu', onCellRightClick);
          boardEl.appendChild(cell);
        }
      }
    }

    function cellEl(r, c) {
      return boardEl.children[r * cols + c];
    }
    function revealCell(r, c) {
      const data = grid[r][c];
      const el = cellEl(r, c);
      el.className = 'cell';
      el.textContent = '';

      if (data.flagged && !data.revealed) {
        el.classList.add('hidden', 'flag');
        return;
      }

      if (!data.revealed) {
        el.classList.add('hidden');
        return;
      }

      el.classList.add('revealed');
      if (data.mine) {
        el.classList.add('mine');
      } else if (data.adjacent > 0) {
        el.textContent = data.adjacent;
        el.classList.add('n' + data.adjacent);
      }
    }

    function renderAll() { 
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++)
      revealCell(r, c);
  }

  function floodReveal(startR, startC) {
    const stack = [[startR, startC]];
    while (stack.length) {
      const [r, c] = stack.pop();
      const data = grid[r][c];
      if (data.revealed || data.flagged) continue;
      data.revealed = true;
      revealedCount++;
      if (data.adjacent === 0 && !data.mine) {
        forEachNeighbor(r, c, (nr, nc) => {
          if (!grid[nr][nc].revealed && !grid[nr][nc].flagged) stack.push([nr, nc]);
        });
      }
    }
  }

  function revealAllMines(hitR, hitC) {
    {
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (grid[r][c].mine) {
            grid[r][c].revealed = true;
          }
        }
      }
      renderAll();
      const hitEl = cellEl(hitR, hitC);
      hitEl.classList.add('mine-hit');
    }
  
  }
})();