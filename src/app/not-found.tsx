import Description from '@/components/template/Description';
import Flex from '@/components/template/Flex';
import Title from '@/components/template/Title';
import Link from 'next/link';

export default function NotFound() {
    return (
        <Flex
            col
            className="mt-32 w-full"
        >
            <Title
                text="404"
                aling="center"
                className="mb-0"
            />
            <Description
                text="Página não encontrada"
                className="text-lg font-semibold"
            />
            <Link
                href={'/catalog'}
                className="bg-red-kino font-bold p-2 rounded-lg hover:brightness-75"
            >
                Voltar para a página inicial
            </Link>
        </Flex>
    );
}
