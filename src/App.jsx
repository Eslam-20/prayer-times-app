import { useEffect, useState } from "react"
import Prayer from "./component/prayer"

function App() {
  const [prayerTimes, setPrayerTimes] = useState({})
  const [dateTime, setDateTime] = useState("")
  const [city, setCity] = useState("Cairo")

  const cities = [
    { name: "القاهره", value: "Cairo" },
    { name: "الاسكندريه", value: "Alexandria" },
    { name: "الجيزه", value: "Giza" },
    { name: "المنصوره", value: "Mansoura" },
    { name: "أسوان", value: "Aswan" },
    { name: "الاقصر", value: "Luxor" }
  ]

  useEffect(() => {
    const fetchprayerTimes = async () => {
      try {
        const response = await fetch(
          `https://api.aladhan.com/v1/timingsByCity?city=${city}&country=Egypt&date=03-09-2024&method=5`
        )
        const data_prayer = await response.json()

        setPrayerTimes(data_prayer.data.timings)
        setDateTime(data_prayer.data.date.gregorian.date)
      } catch (error) {
        console.error(error)
      }
    }

    fetchprayerTimes()
  }, [city])

  const formatTimes = (time) => {
    if (!time) return "00:00"

    let [hours, minutes] = time.split(":").map(Number)
    const period = hours >= 12 ? "PM" : "AM"
    hours = hours % 12 || 12
    minutes = String(minutes).padStart(2, "0")

    return (
      <span dir="ltr">
        {hours}:{minutes} {period}
      </span>
    )
  }


  return (
    <>
      <section>
        <div className="container">
          <div className="top-sec">
            <div className="city">
              <h3>المدينه</h3>
              <select onChange={(e) => setCity(e.target.value)}>
                {cities.map((city_obj) => (
                  <option key={city_obj.value} value={city_obj.value}>
                    {city_obj.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="date">
              <h3>التاريخ</h3>
              <h4>{dateTime}</h4>
            </div>
          </div>

          <Prayer name="الفجر" time={formatTimes(prayerTimes.Fajr)} />
          <Prayer name="الظهر" time={formatTimes(prayerTimes.Dhuhr)} />
          <Prayer name="العصر" time={formatTimes(prayerTimes.Asr)} />
          <Prayer name="المغرب" time={formatTimes(prayerTimes.Maghrib)} />
          <Prayer name="العشاء" time={formatTimes(prayerTimes.Isha)} />
        </div>
      </section>
    </>
  )
}

export default App
