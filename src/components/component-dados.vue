<template>
    <div>

        <div class="title-boleto">
            <div class="row">
                <div class="col-sm-12">
                    <h3>Informe seus dados Pessoais</h3>
                    <h3 v-show="false">Informe seu Endereço</h3>
                    <div class="boleto-total">Total a pagar <span>R$ 9,90</span></div>
                </div>
            </div>
        </div>

        <div class="boleto-info" v-show="false">
            <div class="row">
                <div class="col-sm-12">
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                </div>
            </div>
        </div>

        <div v-show="true">
            <div class="label-dados">
                <div class="row">
                    <div class="col-sm-6 col-nm-np text-center">
                        <input type="radio" name="type" id="pessoa" value="P">
                        <br>
                        <label for="pessoa">PESSOA FÍSICA</label>
                    </div>
                    <div class="col-sm-6 col-nm-np text-center">
                        <input type="radio" name="type" id="empresa" value="C">
                        <br>
                        <label for="empresa">EMPRESA</label>
                    </div>
                </div>

            </div>
            <div class="label-dados">
                <div class="row">
                    <div class="col-sm-12 col-nm-np">
                        <input type="text" class="form-control" name="name" placeholder="Nome">
                    </div>
                </div>
            </div>
            <div class="label-dados">
                <div class="row">
                    <div class="col-sm-6 col-nm-np">
                        <input type="text" class="form-control" name="cpf" placeholder="CPF">
                    </div>
                    <div class="col-sm-6 col-nm-np">
                        <input type="text" class="form-control" name="cnpj" placeholder="CNPJ" readonly>
                    </div>
                </div>
            </div>
            <div class="label-dados">
                <div class="row">
                    <div class="col-sm-12 col-nm-np">
                        <input type="text" class="form-control" name="phone" placeholder="Telefone">
                    </div>
                </div>
            </div>

            <div class="label-dados">
                <div class="row">
                    <div class="col-sm-12 col-nm-np">
                        <a class="boleto-continuar btn btn-default" href="#">CONTINUAR</a>
                    </div>
                </div>
            </div>

        </div>

        <div v-show="false">
            <div class="label-dados">
                <div class="row">
                    <div class="col-nm-np col-sm-12">
                        <input type="text" class="form-control" name="postal_code" placeholder="CEP">
                    </div>
                </div>
            </div>
            <div class="label-dados">
                <div class="row">
                    <div class="col-nm-np col-sm-8">
                        <input type="text" class="form-control" name="street" placeholder="Rua">
                    </div>
                    <div class="col-nm-np col-sm-4">
                        <input type="text" class="form-control" name="number" placeholder="Número">
                    </div>
                </div>
            </div>
            <div class="label-dados">
                <div class="row">
                    <div class="col-nm-np col-sm-7">
                        <input type="text" class="form-control" name="complement" placeholder="Complemento">
                    </div>
                    <div class="col-nm-np col-sm-5">
                        <input type="text" class="form-control" name="neighborhood" placeholder="Bairro">
                    </div>
                </div>
            </div>
            <div class="label-dados">
                <div class="row">
                    <div class="col-nm-np col-sm-9">
                        <input type="text" class="form-control" name="city" placeholder="Cidade">
                    </div>
                    <div class="col-nm-np col-sm-3">
                        <input type="text" class="form-control" name="state" placeholder="Estado">
                    </div>
                </div>
            </div>

            <div class="label-dados">
                <div class="row">
                    <div class="col-sm-12 col-nm-np">
                        <a class="boleto-continuar btn btn-default" href="#">CONTINUAR</a>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
    export default {
        name: "dados",
        data:function () {
            return {

            };
        }
    }
</script>