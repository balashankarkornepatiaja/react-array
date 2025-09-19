import React,{Component} from "react"
 
class Welcome extends Component{

    state={
        course:"java"
    }
    render(){
        return <div>
            
                <select onChange={(e)=>this.setState({course: e.target.value})}>
                    <option value="java Full Stack Developer">java Full Stack Developer</option>
                     <option value="python developer">python developer</option>
                      <option value="Stack Developer">Stack Developer</option>
                       <option value="java Full  Developer">java Full  Developer</option>
                        <option value="Full Developer">Full Developer</option>
                </select>
              <h1>  Welcome to  {this.state.course} Class component
            </h1>
        </div>
    }
}
export default Welcome