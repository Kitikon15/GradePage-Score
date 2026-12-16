import React from "react";
import { Triangle } from 'lucide-react'

const GradeCard = () => {
  return (
    <div className='flex flex-row'>
        <div>SE101 / 3หน่วยกิต</div>
        <div>การพัฒนาเว็บบนมือถือ</div>
        <div>
            <div>84 / 100</div>
            <div>เกรด A</div>
        </div>
        <div>
            <Triangle /> คะแนนแยกส่วน
        </div>
    </div>
  )
}

export default GradeCard