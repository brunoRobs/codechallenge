<template>
  <HeaderComponent />
  <main id="manager">
    <table v-if="alarms.length">
      <thead>
        <tr class="row">
          <th class="cel">serial</th>
          <th class="cel">checked</th>
          <th class="cel">
            <select name="types" v-model="type">
              <option :value="null">type</option>
              <option v-for="(value, key) in Type" :value="value" :key="value">{{ key }}</option>
            </select>
          </th>
          <th class="cel">
            <select name="device-types" v-model="deviceType">
              <option :value="null">device type</option>
              <option v-for="(value, key) in DeviceType" :value="value" :key="value">
                {{ key }}
              </option>
            </select>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="row" v-for="alarm in pages[page]" :key="alarm._id">
          <td class="cel">{{ alarm.serial }}</td>
          <td class="cel">{{ alarm.checked }}</td>
          <td class="cel">{{ Object.keys(Type).find((t) => Type[t] === alarm.type) }}</td>
          <td class="cel">
            {{ Object.keys(DeviceType).find((dt) => DeviceType[dt] === alarm.deviceType) }}
          </td>
        </tr>
      </tbody>
      <tfoot>
        <tr class="row">
          <td class="cel" :style="{ visibility: 'hidden' }"></td>
          <td class="cel pages" colspan="2">
            <div class="wrapper">
              <LeftArrowComponent :class="{ disabled: page === 0 }" @click="page--" />
              {{ page + 1 }}
              <RightArrowComponent
                :class="{ disabled: page === pages.length - 1 }"
                @click="page++"
              />
            </div>
          </td>
          <td class="cel" :style="{ visibility: 'hidden' }"></td>
        </tr>
      </tfoot>
    </table>
    <LoadComponent class="spin" v-else />
  </main>
  <FooterComponent />
</template>

<script setup>
import FooterComponent from './components/FooterComponent.vue'
import HeaderComponent from './components/HeaderComponent.vue'
import LeftArrowComponent from './components/LeftArrowComponent.vue'
import RightArrowComponent from './components/RightArrowComponent.vue'
import LoadComponent from './components/LoadComponent.vue'
import { ref, onMounted, computed, watch } from 'vue'
import { api } from './services/axios'
const Type = Object.freeze({
  BUZZER: 1,
  VIBRACALL: 2,
  LED: 3,
  LOCKDOWN: 4,
  NOTIFICATION: 5,
})
const DeviceType = Object.freeze({
  LASER: 1,
  PIR: 2,
  NTC: 3,
  SHUNT: 4,
  FLOW: 5,
})
let alarms = ref([
  // {
  //   _id: '69273915bf537a3e91219d2b',
  //   serial: '123456789',
  //   type: 4,
  //   checked: false,
  //   deviceType: 1,
  // },
  // {
  //   _id: '6927391abf537a3e91219d2c',
  //   serial: '123456789',
  //   type: 5,
  //   checked: false,
  //   deviceType: 5,
  // },
  // {
  //   _id: '6927391fbf537a3e91219d2d',
  //   serial: '123456789',
  //   type: 2,
  //   checked: false,
  //   deviceType: 1,
  // },
  // {
  //   _id: '69273924bf537a3e91219d2e',
  //   serial: '123456789',
  //   type: 2,
  //   checked: false,
  //   deviceType: 4,
  // },
  // {
  //   _id: '69273929bf537a3e91219d2f',
  //   serial: '123456789',
  //   type: 4,
  //   checked: false,
  //   deviceType: 5,
  // },
  // {
  //   _id: '6927392ebf537a3e91219d30',
  //   serial: '123456789',
  //   type: 1,
  //   checked: false,
  //   deviceType: 5,
  // },
  // {
  //   _id: '69273933bf537a3e91219d31',
  //   serial: '123456789',
  //   type: 5,
  //   checked: false,
  //   deviceType: 2,
  // },
  // {
  //   _id: '69273938bf537a3e91219d32',
  //   serial: '123456789',
  //   type: 4,
  //   checked: false,
  //   deviceType: 1,
  // },
  // {
  //   _id: '6927393dbf537a3e91219d33',
  //   serial: '123456789',
  //   type: 4,
  //   checked: false,
  //   deviceType: 5,
  // },
  // {
  //   _id: '692742b2ff2d1c8d95f14548',
  //   serial: '123456789',
  //   type: 4,
  //   checked: false,
  //   deviceType: 3,
  // },
  // {
  //   _id: '692742b7ff2d1c8d95f14549',
  //   serial: '123456789',
  //   type: 4,
  //   checked: false,
  //   deviceType: 3,
  // },
  // {
  //   _id: '692742bcff2d1c8d95f1454a',
  //   serial: '123456789',
  //   type: 5,
  //   checked: false,
  //   deviceType: 1,
  // },
  // {
  //   _id: '692742c1ff2d1c8d95f1454b',
  //   serial: '123456789',
  //   type: 4,
  //   checked: false,
  //   deviceType: 4,
  // },
  // {
  //   _id: '692742c6ff2d1c8d95f1454c',
  //   serial: '123456789',
  //   type: 5,
  //   checked: false,
  //   deviceType: 2,
  // },
  // {
  //   _id: '692742cbff2d1c8d95f1454d',
  //   serial: '123456789',
  //   type: 1,
  //   checked: false,
  //   deviceType: 3,
  // },
  // {
  //   _id: '692742d0ff2d1c8d95f1454e',
  //   serial: '123456789',
  //   type: 5,
  //   checked: false,
  //   deviceType: 2,
  // },
  // {
  //   _id: '692742d5ff2d1c8d95f1454f',
  //   serial: '123456789',
  //   type: 2,
  //   checked: false,
  //   deviceType: 3,
  // },
  // {
  //   _id: '692742daff2d1c8d95f14550',
  //   serial: '123456789',
  //   type: 3,
  //   checked: false,
  //   deviceType: 2,
  // },
  // {
  //   _id: '692742dfff2d1c8d95f14551',
  //   serial: '123456789',
  //   type: 5,
  //   checked: false,
  //   deviceType: 2,
  // },
  // {
  //   _id: '692742e4ff2d1c8d95f14552',
  //   serial: '123456789',
  //   type: 2,
  //   checked: false,
  //   deviceType: 5,
  // },
  // {
  //   _id: '692742e9ff2d1c8d95f14553',
  //   serial: '123456789',
  //   type: 3,
  //   checked: false,
  //   deviceType: 5,
  // },
  // {
  //   _id: '692742eeff2d1c8d95f14554',
  //   serial: '123456789',
  //   type: 5,
  //   checked: false,
  //   deviceType: 5,
  // },
  // {
  //   _id: '692742f3ff2d1c8d95f14555',
  //   serial: '123456789',
  //   type: 2,
  //   checked: false,
  //   deviceType: 4,
  // },
  // {
  //   _id: '692742f8ff2d1c8d95f14556',
  //   serial: '123456789',
  //   type: 5,
  //   checked: false,
  //   deviceType: 5,
  // },
  // {
  //   _id: '692742fdff2d1c8d95f14557',
  //   serial: '123456789',
  //   type: 3,
  //   checked: false,
  //   deviceType: 4,
  // },
  // {
  //   _id: '69274302ff2d1c8d95f14558',
  //   serial: '123456789',
  //   type: 3,
  //   checked: false,
  //   deviceType: 2,
  // },
  // {
  //   _id: '69274307ff2d1c8d95f14559',
  //   serial: '123456789',
  //   type: 2,
  //   checked: false,
  //   deviceType: 1,
  // },
  // {
  //   _id: '6927430cff2d1c8d95f1455a',
  //   serial: '123456789',
  //   type: 3,
  //   checked: false,
  //   deviceType: 4,
  // },
  // {
  //   _id: '69274311ff2d1c8d95f1455b',
  //   serial: '123456789',
  //   type: 1,
  //   checked: false,
  //   deviceType: 3,
  // },
  // {
  //   _id: '69274316ff2d1c8d95f1455c',
  //   serial: '123456789',
  //   type: 4,
  //   checked: false,
  //   deviceType: 2,
  // },
  // {
  //   _id: '6927431bff2d1c8d95f1455d',
  //   serial: '123456789',
  //   type: 3,
  //   checked: false,
  //   deviceType: 1,
  // },
  // {
  //   _id: '69274320ff2d1c8d95f1455e',
  //   serial: '123456789',
  //   type: 5,
  //   checked: false,
  //   deviceType: 1,
  // },
  // {
  //   _id: '69274325ff2d1c8d95f1455f',
  //   serial: '123456789',
  //   type: 3,
  //   checked: false,
  //   deviceType: 5,
  // },
  // {
  //   _id: '6927432aff2d1c8d95f14560',
  //   serial: '123456789',
  //   type: 1,
  //   checked: false,
  //   deviceType: 1,
  // },
  // {
  //   _id: '6927432fff2d1c8d95f14561',
  //   serial: '123456789',
  //   type: 2,
  //   checked: false,
  //   deviceType: 2,
  // },
  // {
  //   _id: '69274334ff2d1c8d95f14562',
  //   serial: '123456789',
  //   type: 5,
  //   checked: false,
  //   deviceType: 4,
  // },
  // {
  //   _id: '69274339ff2d1c8d95f14563',
  //   serial: '123456789',
  //   type: 2,
  //   checked: false,
  //   deviceType: 2,
  // },
  // {
  //   _id: '6927433eff2d1c8d95f14564',
  //   serial: '123456789',
  //   type: 5,
  //   checked: false,
  //   deviceType: 5,
  // },
  // {
  //   _id: '69274343ff2d1c8d95f14565',
  //   serial: '123456789',
  //   type: 5,
  //   checked: false,
  //   deviceType: 1,
  // },
  // {
  //   _id: '69274348ff2d1c8d95f14566',
  //   serial: '123456789',
  //   type: 2,
  //   checked: false,
  //   deviceType: 2,
  // },
  // {
  //   _id: '6927434dff2d1c8d95f14567',
  //   serial: '123456789',
  //   type: 3,
  //   checked: false,
  //   deviceType: 5,
  // },
  // {
  //   _id: '69274353ff2d1c8d95f14568',
  //   serial: '123456789',
  //   type: 5,
  //   checked: false,
  //   deviceType: 1,
  // },
  // {
  //   _id: '69274358ff2d1c8d95f14569',
  //   serial: '123456789',
  //   type: 4,
  //   checked: false,
  //   deviceType: 5,
  // },
  // {
  //   _id: '6927435dff2d1c8d95f1456a',
  //   serial: '123456789',
  //   type: 2,
  //   checked: false,
  //   deviceType: 5,
  // },
  // {
  //   _id: '69274362ff2d1c8d95f1456b',
  //   serial: '123456789',
  //   type: 5,
  //   checked: false,
  //   deviceType: 4,
  // },
  // {
  //   _id: '69274367ff2d1c8d95f1456c',
  //   serial: '123456789',
  //   type: 4,
  //   checked: false,
  //   deviceType: 4,
  // },
  // {
  //   _id: '6927436cff2d1c8d95f1456d',
  //   serial: '123456789',
  //   type: 2,
  //   checked: false,
  //   deviceType: 5,
  // },
  // {
  //   _id: '69274371ff2d1c8d95f1456e',
  //   serial: '123456789',
  //   type: 2,
  //   checked: false,
  //   deviceType: 4,
  // },
  // {
  //   _id: '69274376ff2d1c8d95f1456f',
  //   serial: '123456789',
  //   type: 2,
  //   checked: false,
  //   deviceType: 4,
  // },
  // {
  //   _id: '6927437bff2d1c8d95f14570',
  //   serial: '123456789',
  //   type: 4,
  //   checked: false,
  //   deviceType: 3,
  // },
  // {
  //   _id: '69274380ff2d1c8d95f14571',
  //   serial: '123456789',
  //   type: 1,
  //   checked: false,
  //   deviceType: 1,
  // },
  // {
  //   _id: '69274385ff2d1c8d95f14572',
  //   serial: '123456789',
  //   type: 3,
  //   checked: false,
  //   deviceType: 5,
  // },
  // {
  //   _id: '6927438aff2d1c8d95f14573',
  //   serial: '123456789',
  //   type: 5,
  //   checked: false,
  //   deviceType: 1,
  // },
  // {
  //   _id: '6927438fff2d1c8d95f14574',
  //   serial: '123456789',
  //   type: 4,
  //   checked: false,
  //   deviceType: 3,
  // },
  // {
  //   _id: '69274394ff2d1c8d95f14575',
  //   serial: '123456789',
  //   type: 4,
  //   checked: false,
  //   deviceType: 4,
  // },
  // {
  //   _id: '69274399ff2d1c8d95f14576',
  //   serial: '123456789',
  //   type: 4,
  //   checked: false,
  //   deviceType: 3,
  // },
  // {
  //   _id: '6927439eff2d1c8d95f14577',
  //   serial: '123456789',
  //   type: 4,
  //   checked: false,
  //   deviceType: 3,
  // },
  // {
  //   _id: '692743a3ff2d1c8d95f14578',
  //   serial: '123456789',
  //   type: 5,
  //   checked: false,
  //   deviceType: 2,
  // },
  // {
  //   _id: '692743a8ff2d1c8d95f14579',
  //   serial: '123456789',
  //   type: 2,
  //   checked: false,
  //   deviceType: 2,
  // },
  // {
  //   _id: '692743adff2d1c8d95f1457a',
  //   serial: '123456789',
  //   type: 1,
  //   checked: false,
  //   deviceType: 1,
  // },
  // {
  //   _id: '692743b2ff2d1c8d95f1457b',
  //   serial: '123456789',
  //   type: 1,
  //   checked: false,
  //   deviceType: 5,
  // },
  // {
  //   _id: '692743b7ff2d1c8d95f1457c',
  //   serial: '123456789',
  //   type: 3,
  //   checked: false,
  //   deviceType: 1,
  // },
  // {
  //   _id: '692743bcff2d1c8d95f1457d',
  //   serial: '123456789',
  //   type: 1,
  //   checked: false,
  //   deviceType: 3,
  // },
  // {
  //   _id: '692743c1ff2d1c8d95f1457e',
  //   serial: '123456789',
  //   type: 2,
  //   checked: false,
  //   deviceType: 2,
  // },
  // {
  //   _id: '692743c6ff2d1c8d95f1457f',
  //   serial: '123456789',
  //   type: 1,
  //   checked: false,
  //   deviceType: 1,
  // },
  // {
  //   _id: '692743cbff2d1c8d95f14580',
  //   serial: '123456789',
  //   type: 4,
  //   checked: false,
  //   deviceType: 5,
  // },
  // {
  //   _id: '692743d0ff2d1c8d95f14581',
  //   serial: '123456789',
  //   type: 2,
  //   checked: false,
  //   deviceType: 1,
  // },
  // {
  //   _id: '692743d5ff2d1c8d95f14582',
  //   serial: '123456789',
  //   type: 4,
  //   checked: false,
  //   deviceType: 3,
  // },
  // {
  //   _id: '692743daff2d1c8d95f14583',
  //   serial: '123456789',
  //   type: 1,
  //   checked: false,
  //   deviceType: 5,
  // },
  // {
  //   _id: '692743dfff2d1c8d95f14584',
  //   serial: '123456789',
  //   type: 4,
  //   checked: false,
  //   deviceType: 1,
  // },
])
const getData = async () => {
  try {
    const response = await api.get('/get')
    alarms.value = JSON.parse(response.data)
    console.log('alarms.value', alarms.value)
  } catch (error) {
    console.error(error)
  } finally {
    setTimeout(getData, 5000)
  }
}
let type = ref(null)
let deviceType = ref(null)
const filteredAlarms = computed(() => {
  return alarms.value.filter(
    (alarm) =>
      (type.value ? alarm.type === type.value : alarm.type) &&
      (deviceType.value ? alarm.deviceType === deviceType.value : alarm.deviceType),
  )
})
const pages = computed(() => {
  return filteredAlarms.value.reduce((acc, _, i) => {
    if (i % 10 === 0) acc.push(filteredAlarms.value.slice(i, i + 10))
    return acc
  }, [])
})
let page = ref(0)
watch(type, () => (page.value = 0))
watch(deviceType, () => (page.value = 0))
onMounted(getData)
</script>

<style scoped>
#manager {
  display: flex;
  justify-content: center;
  align-items: center;
}

.spin {
  animation: rotate 1s linear infinite;
}

@keyframes rotate {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

#manager > table {
  background: rgb(250, 250, 250);
  height: 100%;
  width: 80%;
  padding: 16px 8px;
  border-radius: 10px;
}

.cel {
  text-align: center;
  text-transform: capitalize;
  padding: 16px 12px;
  width: 25%;
  user-select: none;
}

th.cel {
  text-transform: capitalize;
  font-size: 1.5em;
}

td.cel {
  border: 1px solid rgb(200, 200, 200);
  border-radius: 8px;
}

.cel > select {
  height: 100%;
  width: 100%;
  text-align: center;
  text-transform: capitalize;
  font-size: inherit;
  border: none;
  background: none;
  cursor: pointer;
}

.cel > select option {
  background: none;
  cursor: pointer;
}

.cel.pages {
  font-size: 2em;
}

.wrapper {
  display: flex;
  justify-content: space-evenly;
  align-items: center;
}

.wrapper > :hover {
  cursor: pointer;
  color: rgb(150, 150, 150);
}

.disabled {
  pointer-events: none;
  color: rgb(100, 100, 100);
}
</style>
