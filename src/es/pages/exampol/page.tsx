'use client'

import React from 'react'
import { ResponseType } from './../../../../types/response'
import { useGetAliaded } from '../../../../api'
import { Aliaded } from '../../../../types/aliaded'

const Exampol = () => {

  const { result, loading } = useGetAliaded() as ResponseType;

  return (
    <div className='grid justify-center'>
      <div>
        holas
      </div>
      <div>
        {!loading && result && Array.isArray(result) && (
          result.map((aliados: Aliaded) => {
            return (
              <div
                key={aliados.id}
              >{aliados.title}
              </div>
            );
          })
        )}
      </div>
    </div>
  )

}

export default Exampol