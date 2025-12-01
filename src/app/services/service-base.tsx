export abstract class serviceBase {
    static API_URL = "http://localhost:8000";
    
    static getUrl(path:string):string {
        return `${this.API_URL}${path}`;
    }
}