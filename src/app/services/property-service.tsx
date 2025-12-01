import { serviceBase } from "./service-base";

export class PropertyService extends serviceBase {
    static getProperties = async () => {
        const propertyResp = await fetch(this.getUrl('/properties'));

        const properties = await propertyResp.json();

        return properties;
    }


    static getPropertyById = async(id:number) => {
        var propertyResp = await fetch(this.getUrl(`/properties/${id}`));
        var property = await propertyResp.json();
        return property;
    }

    static createProperty = async (propertyData: any) => {
        console.log("propertyData in service", propertyData);
        const response = await fetch(this.getUrl('/properties'), {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(propertyData),
        });
        return response;
    }

    static updateProperty = async (id: number, propertyData: any) => {
        console.log("propertyData in service", propertyData);
        const response = await fetch(this.getUrl(`/properties/${id}`), {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(propertyData),
        });
        return response;
    }

    static deleteProperty = async (id: number) => {
        const response = await fetch(this.getUrl(`/properties/${id}`), {
            method: 'DELETE',
        });
        return response;
    }

    static filterProperties= async(date?: string, persons?: string)=> {
    let url = this.API_URL+'/properties/filter?';
    if (date) url += `date=${date}`;
    if (persons) url += `&persons=${persons}`;
    console.log(url);
    
    var propertyResp = await fetch(url)
    var properties = await propertyResp.json(); 
    console.log("properties", properties);
    
    return properties
  }
};
