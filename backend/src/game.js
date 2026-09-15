export function gameResult(a,b){if(a===b)return 'draw';const wins={stone:'scissors',scissors:'paper',paper:'stone'};return wins[a]===b?'player1':'player2';}
