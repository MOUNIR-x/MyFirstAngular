export class Personne {
    constructor(private _num:number , private _nom:string , private _prenom:string){

    }
    get num (){
        return this._num;
    }
    get nom (){
        return this._nom;
    }
    get prenom(){
        return this._prenom;
    }
    set num(n:number){
        this._num = n ;
    }
    set nom(n:string){
        this._nom= n ;
    }
    set prenom(n:string){
        this._prenom=n;
    }
}
