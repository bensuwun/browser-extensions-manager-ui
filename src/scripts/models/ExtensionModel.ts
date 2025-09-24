export default class ExtensionModel {
    constructor(
        public logo: string,
        public name: string,
        public description: string,
        public isActive: boolean) {
    };

    toggleActive() {
        this.isActive = !this.isActive;
    }
}