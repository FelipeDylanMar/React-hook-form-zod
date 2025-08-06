import { useState } from 'react';
import './styles/global.css';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const createUserFormSchema = z.object({
  name: z.string().nonempty('The name is required')
    //Transform usado para atualizar corretamente o nome de uma pessoa ao inserir os dados no formulário, transformando a primeira letra em upperCase.
    .transform(name => {
      return name.trim().split(' ').map(word => {
        return word[0].toLocaleUpperCase().concat(word.substring(1))
      }).join(' ')
    }),
  email: z.string().min(1, { message: 'The email is required' }),
  //  Caso queira adicionar um tipo específico de email usar .refine(email =>{
  //  return email.endsWith('@teste.com', 'O email precisa ser do tipo @teste.com')
  //  })
  // Isso vai fazer com que só aceite emails com o final '@teste.com'
  password: z.string().min(6, 'Password must be contain max 6 characters'),
  // techs: z.array(z.object({
  //   title: z.string().nonempty('O titulo é obrigatório'),
  //   knowLedge: z.number().min(1, 'O mínimo de caracteres é 1').max(100, 'O máximo de caracteres é 100')
  // }))
});
//Tipo criado para tipar nosso useForm, para inferir que o tipo dele vai ser createUserFormSchema, fazendo assim
//Ele reconhecer todos os campos dentro do createUserFormSchema.
type CreateUserFormData = z.infer<typeof createUserFormSchema>;

export function App() {
  const [output, setOutput] = useState('')
  const {
    register,
    handleSubmit,
    //formSate usado para reconhecer os erros de validação do formulário.
    formState: { errors },
    // control,
  } = useForm<CreateUserFormData>({
    resolver: zodResolver(createUserFormSchema)
  });

  // const { fields, append, remove } = useFieldArray({
  //   control,
  //   name: 'techs',
  // })

  function createUser(data: CreateUserFormData) {
    setOutput(JSON.stringify(data, null, 2))
  }

  return (
    <>
      <main className='min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 flex items-center justify-center p-4'>
        <div className='w-full max-w-md'>
          {/* Header */}
          <div className='text-center mb-8'>
            <div className='mx-auto w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center mb-4 shadow-lg'>
              <svg className='w-8 h-8 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' />
              </svg>
            </div>
            <h1 className='text-3xl font-bold text-gray-900 mb-2'>Criar Conta</h1>
            <p className='text-gray-600'>Preencha os dados para se cadastrar</p>
          </div>

          {/* Form Card */}
          <div className='bg-white/70 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-8'>
            <form onSubmit={handleSubmit(createUser)} className='space-y-6'>

              <div className="space-y-2">
                <label htmlFor="name" className='block text-sm font-semibold text-gray-700'>
                  Nome Completo
                </label>
                <div className='relative'>
                  <input
                    id="name"
                    type="text"
                    className='w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 bg-gray-50/50 hover:bg-white focus:bg-white'
                    placeholder='Digite seu nome completo'
                    {...register('name')}
                  />
                  <div className='absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none'>
                    <svg className='w-5 h-5 text-gray-400' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                      <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' />
                    </svg>
                  </div>
                </div>
                {errors.name && (
                  <div className="flex items-center gap-1 text-red-500 text-sm">
                    <svg className='w-4 h-4' fill='currentColor' viewBox='0 0 20 20'>
                      <path fillRule='evenodd' d='M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z' clipRule='evenodd' />
                    </svg>
                    {errors.name.message}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className='block text-sm font-semibold text-gray-700'>
                  E-mail
                </label>
                <div className='relative'>
                  <input
                    id="email"
                    type="email"
                    className='w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 bg-gray-50/50 hover:bg-white focus:bg-white'
                    placeholder='seu@email.com'
                    {...register('email')}
                  />
                  <div className='absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none'>
                    <svg className='w-5 h-5 text-gray-400' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                      <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207' />
                    </svg>
                  </div>
                </div>
                {errors.email && (
                  <div className="flex items-center gap-1 text-red-500 text-sm">
                    <svg className='w-4 h-4' fill='currentColor' viewBox='0 0 20 20'>
                      <path fillRule='evenodd' d='M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z' clipRule='evenodd' />
                    </svg>
                    {errors.email.message}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <label htmlFor="password" className='block text-sm font-semibold text-gray-700'>
                  Senha
                </label>
                <div className='relative'>
                  <input
                    id="password"
                    type="password"
                    className='w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 bg-gray-50/50 hover:bg-white focus:bg-white'
                    placeholder='Mínimo 6 caracteres'
                    {...register('password')}
                  />
                  <div className='absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none'>
                    <svg className='w-5 h-5 text-gray-400' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                      <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z' />
                    </svg>
                  </div>
                </div>
                {errors.password && (
                  <div className="flex items-center gap-1 text-red-500 text-sm">
                    <svg className='w-4 h-4' fill='currentColor' viewBox='0 0 20 20'>
                      <path fillRule='evenodd' d='M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z' clipRule='evenodd' />
                    </svg>
                    {errors.password.message}
                  </div>
                )}
              </div>

          {/* <div className="flex flex-col gap-1">
            <label htmlFor="Password"> Tecnologias </label>

            {fields.map((field, index) => {
              return (
                <div key={field.id}>
                  <input
                    type="text"
                    className='border border-sinc-200 shadow-sm rounded h-10 px-3'
                    {...register(`techs.${index}.tittle`)}
                  />
                   <input
                    type="number"
                    className='border border-sinc-200 shadow-sm rounded h-10 px-3'
                    {...register('password')}
                  />
                </div>

              )
            })}
          </div> */}

              <button
                type='submit'
                className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold py-3 px-6 rounded-xl hover:from-indigo-600 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transform transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-xl"
              >
                <span className='flex items-center justify-center gap-2'>
                  <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M5 13l4 4L19 7' />
                  </svg>
                  Criar Conta
                </span>
              </button>
            </form>
          </div>

          {/* Output Display */}
          {output && (
            <div className='mt-8 bg-white/70 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-6'>
              <div className='flex items-center gap-2 mb-4'>
                <div className='w-3 h-3 bg-green-500 rounded-full'></div>
                <h3 className='text-lg font-semibold text-gray-900'>Dados Enviados</h3>
              </div>
              <div className='bg-gray-50 rounded-xl p-4 border border-gray-100'>
                <pre className='text-sm text-gray-700 whitespace-pre-wrap font-mono'>
                  {output}
                </pre>
              </div>
            </div>
          )}
        </div>
      </main>
    </>
  )
}

export default App
