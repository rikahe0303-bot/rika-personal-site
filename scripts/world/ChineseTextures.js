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
    careerFreelancerTexture: ['原作经历 · 自由职业开发者'],
    careerHeticTexture: ['原作经历 · 数字创意学院'],
    careerImmersiveGardenTexture: ['原作经历 · 沉浸式创意工作室'],
    careerIRLTeacherTexture: ['原作经历 · 线下教学'],
    careerOnlineTeacherTexture: ['原作经历 · 在线教学'],
    careerUzikTexture: ['原作经历 · 优兹克创意机构']
}
