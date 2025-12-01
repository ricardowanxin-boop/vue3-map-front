<template>
  <div class="visualization-params-container">
    <h2>3D飞机模拟飞行</h2>
    <div class="cesium-container" ref="cesiumContainer"></div>
    <div v-if="loading" class="loading">加载中...</div>
    <div v-if="error" class="error">{{ error }}</div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import * as Cesium from 'cesium'
import 'cesium/Build/Cesium/Widgets/widgets.css'

const cesiumContainer = ref<HTMLElement | null>(null)
const loading = ref(true)
const error = ref('')
let viewer: Cesium.Viewer | null = null
let aircraftEntity: Cesium.Entity | null = null
let flightPath: Cesium.Cartesian3[] = []

// 初始化Cesium
const initCesium = () => {
  if (!cesiumContainer.value) {
    error.value = '容器元素不存在'
    loading.value = false
    return
  }
  
  try {
    // 创建Viewer实例，不使用任何影像源，避免图片加载问题
    viewer = new Cesium.Viewer(cesiumContainer.value, {
      baseLayerPicker: false,
      geocoder: false,
      homeButton: false,
      sceneModePicker: false,
      navigationHelpButton: false,
      animation: false,
      timeline: false,
      fullscreenButton: false,
      infoBox: false,
      selectionIndicator: false,
      terrainProvider: undefined
    })
    
    // 移除默认的影像图层
    if (viewer.scene.imageryLayers.length > 0) {
      viewer.scene.imageryLayers.removeAll()
    }

    // 设置背景色
    viewer.scene.globe.baseColor = Cesium.Color.SKYBLUE

    // 生成飞行轨迹
    generateFlightPath()

    // 创建飞机模型
    createAircraft()

    // 开始飞行动画
    startFlightAnimation()

    // 设置相机视角
    viewer.camera.setView({
      destination: Cesium.Cartesian3.fromDegrees(123.195, 32.687, 10000000),
      orientation: {
        heading: Cesium.Math.toRadians(0),
        pitch: Cesium.Math.toRadians(-60),
        roll: 0.0
      }
    })

    loading.value = false
  } catch (err) {
    error.value = err instanceof Error ? err.message : '初始化Cesium失败'
    loading.value = false
    console.error('初始化Cesium失败:', err)
  }
}

// 生成飞行轨迹
const generateFlightPath = () => {
  // 重庆和东京的坐标，以及中间点
  const positions = [
    Cesium.Cartesian3.fromDegrees(106.5516, 29.5630, 1000), // 重庆
    Cesium.Cartesian3.fromDegrees(110.0, 30.0, 10000),      // 中间点1
    Cesium.Cartesian3.fromDegrees(115.0, 32.0, 15000),      // 中间点2
    Cesium.Cartesian3.fromDegrees(120.0, 33.0, 20000),      // 中间点3
    Cesium.Cartesian3.fromDegrees(125.0, 34.0, 15000),      // 中间点4
    Cesium.Cartesian3.fromDegrees(130.0, 35.0, 10000),      // 中间点5
    Cesium.Cartesian3.fromDegrees(139.8394, 35.6528, 1000)  // 东京
  ]

  flightPath = positions

  // 绘制飞行轨迹线
  if (viewer) {
    viewer.entities.add({
      polyline: {
        positions: flightPath,
        width: 5,
        material: Cesium.Color.RED
      }
    })
  }
}

// 创建飞机模型
const createAircraft = () => {
  if (!viewer) return

  // 创建飞机实体
  aircraftEntity = viewer.entities.add({
    position: flightPath[0],
    point: {
      pixelSize: 15,
      color: Cesium.Color.YELLOW,
      outlineColor: Cesium.Color.BLACK,
      outlineWidth: 3
    },
    label: {
      text: '飞机',
      font: 'bold 16px sans-serif',
      style: Cesium.LabelStyle.FILL_AND_OUTLINE,
      outlineWidth: 2,
      verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
      pixelOffset: new Cesium.Cartesian2(0, -20)
    }
  })
}

// 开始飞行动画
const startFlightAnimation = () => {
  if (!viewer || !aircraftEntity) return

  // 飞行总时间（毫秒）
  const totalDuration = 30000
  // 开始时间
  const startTime = Date.now()
  // 轨迹点数量
  const pointCount = flightPath.length

  // 飞行动画函数
  const fly = () => {
    const elapsed = Date.now() - startTime
    const progress = Math.min(elapsed / totalDuration, 1)

    // 计算当前位置（线性插值）
    const segmentIndex = Math.floor(progress * (pointCount - 1))
    const nextSegmentIndex = Math.min(segmentIndex + 1, pointCount - 1)
    const segmentProgress = (progress * (pointCount - 1)) - segmentIndex

    const currentPos = flightPath[segmentIndex]
    const nextPos = flightPath[nextSegmentIndex]

    // 线性插值计算当前位置
    const position = new Cesium.Cartesian3(
      currentPos.x + (nextPos.x - currentPos.x) * segmentProgress,
      currentPos.y + (nextPos.y - currentPos.y) * segmentProgress,
      currentPos.z + (nextPos.z - currentPos.z) * segmentProgress
    )

    // 更新飞机位置
    if (aircraftEntity) {
      aircraftEntity.position = new Cesium.ConstantPositionProperty(position)
    }

    // 如果动画未完成，继续下一帧
    if (progress < 1) {
      requestAnimationFrame(fly)
    }
  }

  // 开始动画
  fly()
}

// 组件挂载时初始化
onMounted(() => {
  try {
    initCesium()
  } catch (err) {
    error.value = err instanceof Error ? err.message : '初始化失败'
    loading.value = false
    console.error('初始化失败:', err)
  }
})

// 组件卸载时清理
onUnmounted(() => {
  loading.value = true
  error.value = ''
  if (viewer) {
    viewer.destroy()
    viewer = null
  }
  if (cesiumContainer.value) {
    cesiumContainer.value.innerHTML = ''
  }
})
</script>

<style scoped>
.visualization-params-container {
  padding: 0;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  position: relative;
}

h2 {
  margin: 0 0 20px 0;
  font-size: 20px;
  color: #303133;
  padding: 0 20px;
}

.cesium-container {
  width: 100%;
  height: calc(100vh - 120px);
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  background-color: #f0f0f0;
  position: relative;
}

.loading,
.error {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 16px;
  font-weight: bold;
  z-index: 10;
}

.loading {
  color: #007bff;
}

.error {
  color: #dc3545;
}
</style>