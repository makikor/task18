let user = {name: 'Маг', health: 73};
export default function lifeLine(user){
if(user.health>50) return 'healthy'
  if(user.health<50 & user.health>15) return 'wounded'
  else return 'critical'
}

lifeLine(user)