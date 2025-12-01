<template>
  <div class="recognition-history-container">
    <h2>商品列表</h2>

    <!-- 搜索筛选区域 -->
    <el-card class="search-card" shadow="hover">
      <el-form :model="searchForm" label-position="left" label-width="80px" class="search-form">
        <el-row :gutter="20">
          <el-col :xs="24" :sm="12" :md="6" :lg="4" class="form-col">
            <el-form-item label="商品名称">
              <el-input v-model="searchForm.productName" placeholder="请输入商品名称" clearable />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="6" :lg="4" class="form-col">
            <el-form-item label="分类">
              <el-input v-model="searchForm.category" placeholder="请输入分类" clearable />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="6" :lg="4" class="form-col">
            <el-form-item label="价格范围">
              <el-input-number v-model="searchForm.minPrice" placeholder="最低价" :min="0" style="width: 45%; margin-right: 10%" />
              <el-input-number v-model="searchForm.maxPrice" placeholder="最高价" :min="0" style="width: 45%" />
            </el-form-item>
          </el-col>
        </el-row>

        <div class="form-actions">
          <el-button type="primary" @click="handleSearch">搜索</el-button>
          <el-button @click="handleReset">重置</el-button>
        </div>
      </el-form>
    </el-card>

    <!-- 数据表格 -->
    <el-card class="table-card" shadow="hover">
      <div class="table-header">
        <el-button type="primary" size="small" @click="handleAdd">
          <el-icon>
            <Plus />
          </el-icon>
          新增商品
        </el-button>
        <div class="table-actions">
          <el-button type="text" size="small" @click="fetchProductRecords">
            <el-icon>
              <RefreshRight />
            </el-icon>
            刷新
          </el-button>
          <el-button type="text" size="small">
            <el-icon>
              <Download />
            </el-icon>
            导出
          </el-button>
        </div>
      </div>

      <el-table :data="productRecords.list" stripe style="width: 100%" v-loading="loading" element-loading-text="加载中...">
        <el-table-column type="selection" width="55" />
        <el-table-column prop="id" label="ID" min-width="80" />
        <el-table-column prop="name" label="商品名称" min-width="180" />
        <el-table-column prop="price" label="价格" min-width="100">
        </el-table-column>
        <el-table-column prop="category" label="分类" min-width="120" />
        <el-table-column prop="stock" label="库存" min-width="100" />
        <el-table-column prop="createTime" label="创建时间" min-width="160" />
        <el-table-column label="操作" min-width="200" fixed="right">
          <template #default="scope">
            <div class="table-operations">
              <el-button type="text" size="small" @click="viewRecord(scope.row.id)">
                查看
              </el-button>
              <el-button type="text" size="small" @click="editRecord(scope.row.id)">
                编辑
              </el-button>
              <el-button type="text" size="small" @click="deleteRecord(scope.row.id)" style="color: #f56c6c;">
                删除
              </el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页 -->
      <div class="pagination-container">
        <el-pagination v-model:current-page="pagination.currentPage" v-model:page-size="pagination.pageSize"
          :page-sizes="[10, 20, 50, 100]" layout="total, sizes, prev, pager, next, jumper" :total="productRecords.total"
          @size-change="handleSizeChange" @current-change="handleCurrentChange" />
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { Plus, RefreshRight, Download } from '@element-plus/icons-vue'
import { getProducts } from '../../apis/products'

  // 类型定义
  interface SearchForm {
    productName: string
    category: string
    minPrice: number | undefined
    maxPrice: number | undefined
  }

  interface ProductRecord {
    id: number
    productName: string
    price: number
    category: string
    stock: number
    createTime: string
  }

  interface ProductRecords {
    list: ProductRecord[]
    total: number
  }

  interface Pagination {
    currentPage: number
    pageSize: number
  }

  // 响应式数据
  const loading = ref(false)
  const searchForm = reactive<SearchForm>({
    productName: '',
    category: '',
    minPrice: undefined,
    maxPrice: undefined
  })

  const productRecords = reactive<ProductRecords>({
    list: [],
    total: 0
  })

  const pagination = reactive<Pagination>({
    currentPage: 1,
    pageSize: 10
  })

  // 方法
  const fetchProductRecords = async () => {
    loading.value = true
    try {
      // 调用后端接口获取商品数据
      const response:any = await getProducts({
        ...searchForm,
        page: pagination.currentPage,
        pageSize: pagination.pageSize
      })
      console.log('获取商品数据成功:', response)
      // 假设后端返回的数据结构为 { data: { list: [...], total: 100 } }
      if (response.data) {
        productRecords.list = response.data || []
        productRecords.total = response.total || 0
        console.log('商品数据:', productRecords)
      }
    } catch (error) {
      console.error('获取商品数据失败:', error)
    } finally {
      loading.value = false
    }
  }

  const handleSearch = () => {
    pagination.currentPage = 1
    fetchProductRecords()
  }

  const handleReset = () => {
    // 重置搜索表单
    searchForm.productName = ''
    searchForm.category = ''
    searchForm.minPrice = undefined
    searchForm.maxPrice = undefined
    // 重置分页
    pagination.currentPage = 1
    pagination.pageSize = 10
    // 重新获取数据
    fetchProductRecords()
  }

  const handleSizeChange = (size: number) => {
    pagination.pageSize = size
    fetchProductRecords()
  }

  const handleCurrentChange = (page: number) => {
    pagination.currentPage = page
    fetchProductRecords()
  }

  const handleAdd = () => {
    // 新增商品功能
    console.log('新增商品')
  }

  const viewRecord = (id: number) => {
    console.log('查看商品:', id)
  }

  const editRecord = (id: number) => {
    console.log('编辑商品:', id)
  }
  
  const deleteRecord = (id: number) => {
    console.log('删除商品:', id)
  }

// 初始化数据
onMounted(() => {
  fetchProductRecords()
})
</script>

<style scoped>
.recognition-history-container {
  padding: 0;
}

h2 {
  margin: 0 0 20px 0;
  font-size: 20px;
  color: #303133;
}

.search-card {
  margin-bottom: 20px;
}

.search-form {
  margin: 0;
}

.form-col {
  margin-bottom: 15px;
}

.form-actions {
  display: flex;
  justify-content: flex-start;
  margin-top: 10px;
}

.form-actions .el-button {
  margin-right: 10px;
}

.table-card {
  margin-bottom: 20px;
}

.table-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.table-actions {
  display: flex;
  gap: 10px;
}

/* 表格操作按钮样式 */
.table-operations {
  display: flex;
  gap: 10px;
  align-items: center;
  flex-wrap: nowrap;
}

.pagination-container {
  display: flex;
  justify-content: flex-end;
  margin-top: 20px;
}
</style>
