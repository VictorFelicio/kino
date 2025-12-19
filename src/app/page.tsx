import Container from '@/components/template/Container';
import Flex from '@/components/template/Flex';
import Grid from '@/components/template/Grid';
import Wrap from '@/components/template/Wrap';

export default function Home() {
    return (
        <div className="w-96 bg-yellow-300">
            <Container className="bg-blue-500">
                <p className="w-20 h-20 bg-red-500">1</p>
                <p className="w-20 h-20 bg-green-500">2</p>
                <p className="w-20 h-20 bg-yellow-500">3</p>
                <p className="w-20 h-20 bg-yellow-500">3</p>
                <p className="w-20 h-20 bg-yellow-500">3</p>
                <p className="w-20 h-20 bg-yellow-500">3</p>
                <p className="w-20 h-20 bg-yellow-500">3</p>
                <p className="w-20 h-20 bg-yellow-500">3</p>
            </Container>
        </div>
    );
}
