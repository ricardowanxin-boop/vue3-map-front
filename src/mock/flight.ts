import { MockMethod } from 'vite-plugin-mock'
import Mock from 'mockjs'

// 生成随机飞行记录数据
const generateFlightRecords = () => {
  const records: any[] = []
  const statuses = ['正常', '异常', '处理中']
  const flightTypes = ['客运', '货运', '测试']
  const weatherConditions = ['晴天', '多云', '阴天', '小雨']
  
  for (let i = 1; i <= 20; i++) {
    records.push({
      id: i,
      fileName: `flight-data-${i}.csv`,
      aircraftNumber: `B-${Mock.Random.string('number', 4)}`,
      recordDate: Mock.Random.date('yyyy-MM-dd'),
      takeoffTime: Mock.Random.time('HH:mm:ss'),
      landingTime: Mock.Random.time('HH:mm:ss'),
      takeoffAirport: `${Mock.Random.city()}-${Mock.Random.string('upper', 3)}`,
      landingAirport: `${Mock.Random.city()}-${Mock.Random.string('upper', 3)}`,
      flightType: Mock.Random.pick(flightTypes),
      status: Mock.Random.pick(statuses),
      weather: Mock.Random.pick(weatherConditions),
      flightDuration: `${Mock.Random.integer(1, 10)}h${Mock.Random.integer(0, 59)}m`,
      user: `user-${Mock.Random.string('lower', 5)}`,
      createTime: Mock.Random.datetime('yyyy-MM-dd HH:mm:ss'),
      operation: ''
    })
  }
  
  return records
}

export default [
  {
    url: '/api/flight/records',
    method: 'get',
    response: ({ query }: { query: { page?: string; pageSize?: string } }) => {
      const { page = 1, pageSize = 10 } = query
      const records = generateFlightRecords()
      const start = (Number(page) - 1) * Number(pageSize)
      const end = start + Number(pageSize)
      const data = records.slice(start, end)
      
      return {
        code: 200,
        message: '获取飞行记录成功',
        data: {
          list: data,
          total: records.length,
          page: Number(page),
          pageSize: Number(pageSize)
        }
      }
    }
  },
  {
    url: '/api/flight/record/:id',
    method: 'get',
    response: ({ params }: { params: { id: string } }) => {
      const { id } = params
      
      return {
        code: 200,
        message: '获取飞行记录详情成功',
        data: {
          id: Number(id),
          fileName: `flight-data-${id}.csv`,
          aircraftNumber: `B-${Mock.Random.string('number', 4)}`,
          recordDate: Mock.Random.date('yyyy-MM-dd'),
          takeoffTime: Mock.Random.time('HH:mm:ss'),
          landingTime: Mock.Random.time('HH:mm:ss'),
          takeoffAirport: `${Mock.Random.city()}-${Mock.Random.string('upper', 3)}`,
          landingAirport: `${Mock.Random.city()}-${Mock.Random.string('upper', 3)}`,
          flightType: Mock.Random.pick(['客运', '货运', '测试']),
          status: Mock.Random.pick(['正常', '异常', '处理中']),
          weather: Mock.Random.pick(['晴天', '多云', '阴天', '小雨']),
          flightDuration: `${Mock.Random.integer(1, 10)}h${Mock.Random.integer(0, 59)}m`,
          user: `user-${Mock.Random.string('lower', 5)}`,
          createTime: Mock.Random.datetime('yyyy-MM-dd HH:mm:ss'),
          details: {
            altitude: `${Mock.Random.integer(10000, 12000)}ft`,
            speed: `${Mock.Random.integer(400, 600)}km/h`,
            fuelConsumption: `${Mock.Random.integer(1000, 2000)}kg`,
            passengers: Mock.Random.integer(0, 300)
          }
        }
      }
    }
  }
] as MockMethod[]
