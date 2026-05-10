import React from 'react';
import { Button, Input } from 'antd';
import { SearchOutlined } from '@ant-design/icons';


const Navbar = () => {
    return (
        <>
           <div className='searching-navigation'>
                <div className='search'>
                     <SearchOutlined style={{color: "#999"}}/>
                     <Input  placeholder="Searching new item..." variant="borderless" />
                </div>

                <div className='btn-newitem'>
                      <Button type="primary" className='btn-1'>New items</Button>
                </div>
           </div>
        </>
    )
}

export default Navbar