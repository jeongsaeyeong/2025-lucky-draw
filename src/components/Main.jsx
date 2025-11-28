import React, { useState } from 'react'
import Logo from '../assets/img/logo.png'
import { useNavigate } from 'react-router-dom'

const Main = () => {
    const navigation = useNavigate()
    const [people, setPeople] = useState(0)

    const onGo = () => {
        navigation(`/result/${people}`)
    }

    return (
        <div className='Main_wrap'>
            <div className="popup_wrap">
                <div>
                    <h1><img src={Logo} alt="" /></h1>
                    <p>2025 레즈비언주간 {'<'}OUT-ING: 밖으로 나온 레즈비언들{'>'}</p>
                </div>
                <div>
                    <input onChange={(e) => { setPeople(e.target.value) }} type="number" placeholder='인원 수를 입력하세요' />
                    <button onClick={() => { onGo() }}>럭키 레즈 뽑기</button>
                </div>
            </div>
        </div>
    )
}

export default Main