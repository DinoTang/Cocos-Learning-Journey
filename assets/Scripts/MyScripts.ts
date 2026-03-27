import { _decorator, Component, Node } from 'cc';
import { STATUS } from './Status';
import { CourseInterface } from './CourseInterface';

const { ccclass, property } = _decorator;

@ccclass('MyScripts')
export class MyScripts extends Component {

    start() {
        let courseOne = this.createOneCourse_1("Ngôn ngữ lập trình TypeScript", "7:00 am", 35);
        let courseTwo = this.createOneCourse_2(undefined, 40, );
        let courseThree = this.createOneCourse_3();
        this.showInfoCourse(courseThree);
    }

    update(deltaTime: number) {

    }
    protected createOneCourse_1(name: string, time: string, count: number): CourseInterface{
        let course: CourseInterface = {
            name: name,
            time: time,
            count: count
        };

        return course;
    }
    
    protected showInfoCourse(course: CourseInterface): void {
        console.log("Lớp: " + course.name + " - Thời gian: " + course.time + " - Số lượng: " + course.count);
    }

    protected createOneCourse_2(name: string,  count: number, time?: string): CourseInterface{
        if(name === void 0) name = "Công nghệ phần mềm";
        if(time == null) time = "9:50 am";
        
        let course: CourseInterface = {
            name: name,
            time: time,
            count: count
        };
        return course;
    }

    protected createOneCourse_3(name: string = "Giải tích 1",  count?: number, time?: string): CourseInterface{
        if(count == null) count = 25;
        if(time == null) time = "9:00 am";
        
        let course: CourseInterface = {
            name: name,
            time: time,
            count: count
        };
        return course;
    }
}


