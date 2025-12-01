<template>
  <div class="dashboard-container">
    <!-- 欢迎信息 -->
    <el-card class="welcome-card" shadow="hover">
      <div class="welcome-content">
        <h2>欢迎回来，{{ username }}！</h2>
        <p>今天是 {{ currentDate }}，祝您工作愉快！</p>
      </div>
    </el-card>
    
    <!-- 统计卡片 -->
    <el-row :gutter="20" class="stats-row">
      <el-col :xs="24" :sm="12" :md="6" class="stat-col">
        <el-card shadow="hover" class="stat-card">
          <el-statistic
            title="总飞行次数"
            :value="totalFlights"
            :precision="0"
            value-style="color: #3f8600"
          >
            <template #prefix>
              <el-icon color="#3f8600"><Place /></el-icon>
            </template>
          </el-statistic>
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="12" :md="6" class="stat-col">
        <el-card shadow="hover" class="stat-card">
          <el-statistic
            title="总飞行时长"
            :value="totalFlightHours"
            :precision="1"
            value-style="color: #13c2c2"
          >
            <template #prefix>
              <el-icon color="#13c2c2"><Clock /></el-icon>
            </template>
            <template #suffix>小时</template>
          </el-statistic>
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="12" :md="6" class="stat-col">
        <el-card shadow="hover" class="stat-card">
          <el-statistic
            title="今日飞行次数"
            :value="todayFlights"
            :precision="0"
            value-style="color: #1890ff"
          >
            <template #prefix>
              <el-icon color="#1890ff"><Calendar /></el-icon>
            </template>
          </el-statistic>
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="12" :md="6" class="stat-col">
        <el-card shadow="hover" class="stat-card">
          <el-statistic
            title="本月飞行次数"
            :value="monthFlights"
            :precision="0"
            value-style="color: #722ed1"
          >
            <template #prefix>
              <el-icon color="#722ed1"><Document /></el-icon>
            </template>
          </el-statistic>
        </el-card>
      </el-col>
    </el-row>
    
    <!-- 图表和数据列表 -->
    <el-row :gutter="20" class="content-row">
      <!-- 飞行记录趋势图 -->
      <el-col :xs="24" :md="12" class="chart-col">
        <el-card shadow="hover" class="chart-card">
          <template #header>
            <div class="card-header">
              <span>飞行记录趋势</span>
              <el-select v-model="chartType" placeholder="选择类型" size="small">
                <el-option label="日" value="day" />
                <el-option label="周" value="week" />
                <el-option label="月" value="month" />
              </el-select>
            </div>
          </template>
          <div class="chart-container">
            <el-empty description="暂无数据" v-if="!chartData.length" />
            <div v-else class="chart-placeholder">
              <!-- 这里可以集成ECharts等图表库 -->
              <div class="chart-skeleton">
                <div class="chart-line"></div>
                <div class="chart-line"></div>
                <div class="chart-line"></div>
              </div>
              <p class="chart-placeholder-text">飞行记录趋势图</p>
            </div>
          </div>
        </el-card>
      </el-col>
      
      <!-- 飞行类型分布 -->
      <el-col :xs="24" :md="12" class="chart-col">
        <el-card shadow="hover" class="chart-card">
          <template #header>
            <div class="card-header">
              <span>飞行类型分布</span>
            </div>
          </template>
          <div class="chart-container">
            <el-empty description="暂无数据" v-if="!flightTypeData.length" />
            <div v-else class="chart-placeholder">
              <!-- 这里可以集成ECharts等图表库 -->
              <div class="chart-pie"></div>
              <p class="chart-placeholder-text">飞行类型分布图</p>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
    
    <!-- 最近飞行记录 -->
    <el-card shadow="hover" class="recent-records-card">
      <template #header>
        <div class="card-header">
          <span>最近飞行记录</span>
          <el-button type="text" @click="viewAllRecords">查看全部</el-button>
        </div>
      </template>
      <el-table :data="recentRecords" stripe style="width: 100%">
        <el-table-column prop="fileName" label="文件名" width="180" />
        <el-table-column prop="aircraftNumber" label="航班号" width="120" />
        <el-table-column prop="recordDate" label="记录日期" width="120" />
        <el-table-column prop="takeoffTime" label="起飞时间" width="100" />
        <el-table-column prop="landingTime" label="降落时间" width="100" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="scope">
            <el-tag
              :type="scope.row.status === '正常' ? 'success' : scope.row.status === '异常' ? 'danger' : 'warning'"
              size="small"
            >
              {{ scope.row.status }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="flightDuration" label="飞行时长" width="100" />
        <el-table-column prop="user" label="操作人" width="100" />
        <el-table-column label="操作" min-width="150" fixed="right">
          <template #default="scope">
            <div class="table-operations">
              <el-button type="text" size="small" @click="viewRecord(scope.row.id)">
                查看
              </el-button>
              <el-button type="text" size="small" @click="editRecord(scope.row.id)">
                编辑
              </el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { Place, Clock, Calendar, Document } from '@element-plus/icons-vue'

const router = useRouter()

// 类型定义
interface RecentRecord {
  id: number
  fileName: string
  aircraftNumber: string
  recordDate: string
  takeoffTime: string
  landingTime: string
  status: string
  flightDuration: string
  user: string
}

// 响应式数据
const chartType = ref('day')
const chartData = ref<Array<{date: string, value: number}>>([])
const flightTypeData = ref<Array<{name: string, value: number}>>([])
const recentRecords = ref<RecentRecord[]>([])

// 统计数据
const totalFlights = ref(1256)
const totalFlightHours = ref(8924.5)
const todayFlights = ref(24)
const monthFlights = ref(320)

// 计算属性
const currentDate = computed(() => {
  return new Date().toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long'
  })
})

const username = computed(() => {
  const userInfo = localStorage.getItem('userInfo')
  if (userInfo) {
    return JSON.parse(userInfo).name || '管理员'
  }
  return '管理员'
})

// Mock数据 - 最近飞行记录
const mockRecentRecords = [
  { id: 1, fileName: 'flight_20251125_001', aircraftNumber: 'CA1234', recordDate: '2025-11-25', takeoffTime: '08:00', landingTime: '10:30', status: '正常', flightDuration: '2h30m', user: '管理员' },
  { id: 2, fileName: 'flight_20251124_002', aircraftNumber: 'CA5678', recordDate: '2025-11-24', takeoffTime: '14:00', landingTime: '16:45', status: '正常', flightDuration: '2h45m', user: '管理员' },
  { id: 3, fileName: 'flight_20251123_003', aircraftNumber: 'CA9012', recordDate: '2025-11-23', takeoffTime: '09:30', landingTime: '12:15', status: '异常', flightDuration: '2h45m', user: '管理员' },
  { id: 4, fileName: 'flight_20251122_004', aircraftNumber: 'CA3456', recordDate: '2025-11-22', takeoffTime: '11:00', landingTime: '13:30', status: '正常', flightDuration: '2h30m', user: '管理员' },
  { id: 5, fileName: 'flight_20251121_005', aircraftNumber: 'CA7890', recordDate: '2025-11-21', takeoffTime: '15:30', landingTime: '18:00', status: '正常', flightDuration: '2h30m', user: '管理员' },
  { id: 6, fileName: 'flight_20251120_006', aircraftNumber: 'CA2345', recordDate: '2025-11-20', takeoffTime: '07:00', landingTime: '09:45', status: '正常', flightDuration: '2h45m', user: '管理员' },
  { id: 7, fileName: 'flight_20251119_007', aircraftNumber: 'CA6789', recordDate: '2025-11-19', takeoffTime: '10:00', landingTime: '12:30', status: '正常', flightDuration: '2h30m', user: '管理员' },
  { id: 8, fileName: 'flight_20251118_008', aircraftNumber: 'CA0123', recordDate: '2025-11-18', takeoffTime: '13:30', landingTime: '16:15', status: '异常', flightDuration: '2h45m', user: '管理员' },
  { id: 9, fileName: 'flight_20251117_009', aircraftNumber: 'CA4567', recordDate: '2025-11-17', takeoffTime: '16:00', landingTime: '18:30', status: '正常', flightDuration: '2h30m', user: '管理员' },
  { id: 10, fileName: 'flight_20251116_010', aircraftNumber: 'CA8901', recordDate: '2025-11-16', takeoffTime: '08:30', landingTime: '11:00', status: '正常', flightDuration: '2h30m', user: '管理员' }
]

// 方法
const viewAllRecords = () => {
  router.push('/data/recognition-history')
}

const viewRecord = (id: number) => {
  router.push(`/data/recognition-history/${id}`)
}

const editRecord = (id: number) => {
  router.push(`/data/recognition-history/${id}/edit`)
}

// 获取最近飞行记录
const getRecentRecords = async () => {
  try {
    // 使用延时模拟网络请求
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        recentRecords.value = mockRecentRecords
        resolve()
      }, 500)
    })
  } catch (error) {
    console.error('获取最近飞行记录失败:', error)
  }
}

// 初始化数据
onMounted(() => {
  getRecentRecords()
  // 模拟图表数据
  chartData.value = Array.from({ length: 7 }, (_, i) => ({
    date: `2025-11-${25 - i}`,
    value: Math.floor(Math.random() * 30) + 10
  }))
  flightTypeData.value = [
    { name: '客运', value: 65 },
    { name: '货运', value: 25 },
    { name: '测试', value: 10 }
  ]
})
</script>

<style scoped>
.dashboard-container {
  padding: 0;
}

.welcome-card {
  margin-bottom: 20px;
}

.welcome-content h2 {
  margin: 0 0 10px 0;
  font-size: 24px;
  color: #303133;
}

.welcome-content p {
  margin: 0;
  color: #606266;
  font-size: 14px;
}

.stats-row {
  margin-bottom: 20px;
}

.stat-col {
  margin-bottom: 20px;
}

.stat-card {
  height: 100%;
  transition: all 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.content-row {
  margin-bottom: 20px;
}

.chart-col {
  margin-bottom: 20px;
}

.chart-card {
  height: 100%;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.chart-container {
  height: 300px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.chart-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: #fafafa;
  border-radius: 4px;
}

.chart-skeleton {
  width: 80%;
  height: 60%;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  align-items: center;
}

.chart-line {
  width: 100%;
  height: 20px;
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: loading 1.5s infinite;
  border-radius: 10px;
}

.chart-pie {
  width: 150px;
  height: 150px;
  border-radius: 50%;
  background: conic-gradient(
    #409eff 0deg 126deg,
    #67c23a 126deg 234deg,
    #e6a23c 234deg 360deg
  );
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 20px;
}

.chart-pie::after {
  content: '';
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background-color: #fff;
}

.chart-placeholder-text {
  color: #909399;
  font-size: 14px;
  margin: 0;
}

.recent-records-card {
  margin-bottom: 20px;
}

/* 表格操作按钮样式 */
.table-operations {
  display: flex;
  gap: 10px;
  align-items: center;
  flex-wrap: nowrap;
}

@keyframes loading {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}
</style>