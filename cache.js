async function main(){
  // технический метод для остановки времени
  const sleep = async (n) => new Promise((resolve) => setTimeout(resolve, n))


  const counter = 0

  function func(){
      return ++counter
  }
  // писть код тут
  function createCash(func, time) {
    let cachedValue = null
    let lastCallTime = 0

    return function () {
      const now = Date.now()
      if (!lastCallTime || now - lastCallTime >= time) {
        cachedValue = func()
        lastCallTime = now
      }

      return cachedValue
    }
  }

  // пример использования
  const myCash = createCash(func, 1000) // функция принимает на ход функцию для вызова, и время через которое значение становится неактуальным

  await sleep(1000)
  console.log(myCash()) // 1
  console.log(myCash()) // 1


  await sleep(3000)
  console.log(myCash()) // 2
  console.log(myCash()) // 2

}

main()