import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const Result = () => {
    const { people } = useParams()
    const total = Number(people)

    const [lucky, setLucky] = useState(null)
    const [pickedList, setPickedList] = useState([]) // 이미 뽑힌 번호
    const [isLoading, setIsLoading] = useState(true)

    const drawNumber = () => {
        const remaining = []

        // 남은 번호 목록 만들기
        for (let i = 1; i <= total; i++) {
            if (!pickedList.includes(i)) {
                remaining.push(i)
            }
        }

        // 남은 번호가 없으면 종료
        if (remaining.length === 0) {
            setLucky("모두 뽑았습니다!")
            return
        }

        const randomPick = remaining[Math.floor(Math.random() * remaining.length)]

        // 로딩 → 결과 표시
        setIsLoading(true)
        const timer = setTimeout(() => {
            setLucky(randomPick)
            setPickedList(prev => [...prev, randomPick])
            setIsLoading(false)
        }, 1500)

        return () => clearTimeout(timer)
    }

    // 처음 페이지 진입 시 최초 1회 실행
    useEffect(() => {
        drawNumber()
    }, [])

    return (
        <div className='Result_wrap Main_wrap'>
            <div className="popup_wrap">

                {isLoading ? (
                    <div className='loading'>
                        <h2>두구두구...</h2>
                    </div>
                ) : (
                    <div className="result">
                        <p>축하합니다!</p>
                        <h2>
                            {typeof lucky === "number" ? `${lucky}번!` : lucky}
                        </h2>

                        {pickedList.length < total && (
                            <button onClick={drawNumber} className="retry_btn">
                                한 번 더 뽑기
                            </button>
                        )}

                        {pickedList.length === total && (
                            <p>모든 인원이 뽑혔습니다!</p>
                        )}
                    </div>
                )}

            </div>
        </div>
    )
}

export default Result
