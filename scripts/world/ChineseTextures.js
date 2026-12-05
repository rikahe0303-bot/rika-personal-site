import * as THREE from 'three/webgpu'

export function chineseTexture(lines, width = 2048, height = 512) {
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    const context = canvas.getContext('2d')
    context.fillStyle = '#000000'
    context.fillRect(0, 0, width, height)
    context.fillStyle = '#ffffff'
    context.textAlign = 'center'
    context.textBaseline = 'middle'
    const size = Math.min(height / (lines.length + 1), width / Math.max(...lines.map(line => line.length), 1) * 0.85)
    context.font = `600 ${size}px "PingFang SC", "Microsoft YaHei", sans-serif`
    lines.forEach((line, index) => context.fillText(line, width / 2, height * (index + 1) / (lines.length + 1), width * 0.94))
    const result = new THREE.CanvasTexture(canvas)
    result.flipY = false
    result.minFilter = THREE.LinearFilter
    result.magFilter = THREE.LinearFilter
    result.generateMipmaps = false
    return result
}

export const careerLabels = {
    timeMachineScreenFolioTexture: ['认识水水', '内容策划与 AI 创作'],
    timeMachineScreenMGSTexture: ['生活中的我', '旅行 户外 游戏 手作'],
    careerFreelancerTexture: ['AI 影像与剪辑', '图像创作 字幕 节奏与声音'],
    careerHeticTexture: ['持续学习与实践', '把学到的方法用进自己的项目'],
    careerImmersiveGardenTexture: ['内容策划与 IP', '账号定位 选题 文案与运营'],
    careerIRLTeacherTexture: ['行政与事务统筹', '沟通 采购 流程与细节跟进'],
    careerOnlineTeacherTexture: ['网页与创作工具', '个人网站 技能库与互动实验'],
    careerUzikTexture: ['茶饮与酒吧经营', '门店筹建 品牌呈现与客户维护']
}
