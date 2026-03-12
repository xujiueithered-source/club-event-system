Page({
data:{
slots:[
"3月20日 14:00",
"3月20日 16:00",
"3月21日 14:00",
"3月21日 19:00"
],
selected:[]
},

onChange(e){
this.setData({
selected:e.detail.value
})
},

submit(){
wx.showToast({
title:'投票成功',
icon:'success'
})
}
})