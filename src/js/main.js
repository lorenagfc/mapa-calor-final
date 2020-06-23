import ComponentDados from '../components/component-dados';
class ComponentBoleto{
    constructor(props) {
        return new Vue({
            el: 'component-boleto',
            mounted() {
                console.log(props);
            },
            data(){
                return {
                    dados:false,
                    show:false
                }
            },
            methods:{
                close(e){

                    if(!e.target.classList.contains('v-buttom-boleto')) this.show = false;
                }
            },
            components:{
                'dados':ComponentDados
            },
            template: `
                <div v-if="show" class="component-boleto">
                    <div class="box-boleto" v-click-outside="close">
                        <dados refs="dados" v-if="!dados"></dados>
                    </div>
                    <div class="overlay-boleto"></div>
                </div>`
        })
    }
}
Vue.directive('click-outside', {
    bind: function (el, binding, vnode) {
        el.clickOutsideEvent = function (event) {
            if (!(el == event.target || el.contains(event.target))) vnode.context[binding.expression](event);

        };
        document.body.addEventListener('click', el.clickOutsideEvent)
    },
    unbind: function (el) {
        document.body.removeEventListener('click', el.clickOutsideEvent)
    },
});
window.ComponentBoleto = ComponentBoleto;