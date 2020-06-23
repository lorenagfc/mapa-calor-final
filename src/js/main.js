class ComponentName{
    constructor(props) {
        return new Vue({
            el: 'component-name',
            data: function(){
                return {
                    message: 'Hello World',
                    sub_message: 'If you see this message, VueJS has started successfully.',
                    message_prop: props ? props.message : ''
                }
            },
            template: `
                <div>
                    <h1>{{ message }}</h1>
                    <p>{{ sub_message }}</p>
                    <p v-if="message_prop">{{ message_prop }}</p>
                </div>`
        })
    }
}

window.ComponentName = ComponentName;