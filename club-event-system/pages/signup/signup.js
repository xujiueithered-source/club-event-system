Page({
submit(e){

const name=e.detail.value.name
const student=e.detail.value.student

if(!name||!student){
wx.showToast({
title:'请填写完整',
icon:'none'
})
return
}

wx.showToast({
title:'报名成功'
})

}
})