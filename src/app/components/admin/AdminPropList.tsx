import { PropertyService } from '@/app/services/property-service';
import React, { useEffect,useState } from 'react'
import AdminPropCard from './AdminPropCard';
import CreatePropertyModal from './PropertyModal';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch } from '@/app/store/store';
import { fetchProperties } from '@/app/store/propertySlice';

export default function AdminPropList() {
    const dispatch = useDispatch<AppDispatch>();

    const properties = useSelector((state:any)=> state.properties.list);
    // console.log("data",properties);
    

    useEffect( () => {
        dispatch(fetchProperties());
    }, [dispatch]);

    
    const openModal = async () => {
  const { Modal } = await import("bootstrap");
  const modalEl = document.getElementById("createPropertyModal");

  if (modalEl) {
    const modal = new Modal(modalEl, { backdrop: true });
    modal.show();
  }
};

  return (
    <div>
         <button
          className="btn btn-primary"
          onClick={openModal}
        >
          ➕ Create Property
        </button>
        <table className='table table-bordered'>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Capacity</th>
                    <th>Cost</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
        {
            properties.map((p :any, index:number) =>(
                <AdminPropCard key={index} propertyId={p.id} />
            ))
        }
        </tbody>
        </table>
        <CreatePropertyModal />
    </div>
  )
}
